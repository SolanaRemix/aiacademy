import { getQuickJS } from "quickjs-emscripten";

export type SandboxResult = { ok: boolean; output: string | null; error: string | null; ms: number; runtime: string };

type VmHandle = { dispose: () => void };
type VmResult = { error?: VmHandle; value?: VmHandle };
type Vm = { dispose: () => void; evalCode: (code: string) => VmResult; dump: (handle: VmHandle) => unknown };
type Runtime = {
  dispose: () => void;
  setMemoryLimit: (bytes: number) => void;
  setMaxStackSize: (bytes: number) => void;
  setInterruptHandler: (fn: () => boolean) => void;
  newContext: () => Vm;
};

/** JavaScript only, inside QuickJS. No Node, network, or filesystem is injected. */
export async function runJavaScript(source: string): Promise<SandboxResult> {
  const started = Date.now();
  if (source.length > 20000) return { ok: false, output: null, error: "Source is longer than 20,000 characters. Nothing ran.", ms: 0, runtime: "quickjs" };
  let runtime: Runtime | null = null;
  let vm: Vm | null = null;
  try {
    const QuickJS = await getQuickJS();
    runtime = QuickJS.newRuntime() as unknown as Runtime;
    runtime.setMemoryLimit(8 * 1024 * 1024);
    runtime.setMaxStackSize(256 * 1024);
    const deadline = Date.now() + 1500;
    runtime.setInterruptHandler(() => Date.now() > deadline);
    vm = runtime.newContext();
    const wrapped = `const __logs = [];
const console = { log: (...args) => { __logs.push(args.map((item) => { try { return typeof item === "string" ? item : JSON.stringify(item); } catch (error) { return String(item); } }).join(" ")); } };
${source}
__logs.join("\\n");`;
    const result = vm.evalCode(wrapped);
    if (result.error) {
      const error = String(vm.dump(result.error)).slice(0, 500);
      result.error.dispose();
      return { ok: false, output: null, error, ms: Date.now() - started, runtime: "quickjs" };
    }
    const output = String(vm.dump(result.value as VmHandle) ?? "").slice(0, 4000);
    result.value?.dispose();
    return { ok: true, output, error: null, ms: Date.now() - started, runtime: "quickjs" };
  } catch (error) {
    return { ok: false, output: null, error: error instanceof Error ? error.message : "The sandbox stopped the script.", ms: Date.now() - started, runtime: "quickjs" };
  } finally {
    vm?.dispose();
    runtime?.dispose();
  }
}

export function refusePython(): SandboxResult {
  return {
    ok: false,
    output: null,
    error: "Python is not bundled. JavaScript runs in QuickJS. This Python source was not executed.",
    ms: 0,
    runtime: "none",
  };
}