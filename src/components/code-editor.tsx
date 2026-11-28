import { useEffect, useRef, useState } from "react";
import "monaco-editor/min/vs/editor/editor.main.css";

type Language = "python" | "javascript" | "academy-prompt";

function registerPrompt(monaco: typeof import("monaco-editor")) {
  if (monaco.languages.getLanguages().some((language) => language.id === "academy-prompt")) return;
  monaco.languages.register({ id: "academy-prompt" });
  monaco.languages.setMonarchTokensProvider("academy-prompt", {
    tokenizer: {
      root: [
        [/^(Role|Objective|Context|Input|Constraints|Output|Safety|Evaluation|Examples|Mode):/, "keyword"],
        [/\b(unknown|limitation|do not invent)\b/i, "string"],
        [/#.*$/, "comment"],
      ],
    },
  });
}

export function CodeEditor({ language, value, onChange, height = 320 }: { language: Language; value: string; onChange: (value: string) => void; height?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  const [failed, setFailed] = useState(false);
  onChangeRef.current = onChange;

  useEffect(() => {
    const node = host.current;
    if (!node || failed) return;
    let editor: { dispose: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const monaco = await import("monaco-editor");
      const [editorWorker, tsWorker] = await Promise.all([
        import("monaco-editor/esm/vs/editor/editor.worker?worker"),
        import("monaco-editor/esm/vs/language/typescript/ts.worker?worker"),
      ]);
      (globalThis as typeof globalThis & { MonacoEnvironment?: { getWorker: (id: string, label: string) => Worker } }).MonacoEnvironment = {
        getWorker(_id, label) {
          if (label === "typescript" || label === "javascript") return new tsWorker.default();
          return new editorWorker.default();
        },
      };
      if (cancelled) return;
      registerPrompt(monaco);
      monaco.editor.defineTheme("gaa-midnight", {
        base: "vs-dark",
        inherit: true,
        rules: [
          { token: "keyword", foreground: "B9A6FF" },
          { token: "string", foreground: "3DBE86" },
          { token: "comment", foreground: "6D7C96" },
        ],
        colors: {
          "editor.background": "#0A101C",
          "editor.foreground": "#E7EEF8",
          "editorLineNumber.foreground": "#6D7C96",
          "editor.selectionBackground": "#243049",
        },
      });
      const created = monaco.editor.create(node, {
        value,
        language: language === "academy-prompt" ? "academy-prompt" : language,
        theme: "gaa-midnight",
        automaticLayout: true,
        minimap: { enabled: false },
        fontSize: 13,
        wordWrap: "on",
        scrollBeyondLastLine: false,
        tabSize: 2,
        padding: { top: 8 },
      });
      created.onDidChangeModelContent(() => onChangeRef.current(created.getValue()));
      editor = created;
    })().catch(() => {
      if (!cancelled) setFailed(true);
    });
    return () => {
      cancelled = true;
      editor?.dispose();
    };
    // The editor owns the buffer after mount. Remount with `key` when a saved snippet is loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, failed]);

  if (failed) {
    return (
      <label className="block text-sm text-muted">
        Highlighter failed to load. This plain editor still saves your text. Code is not executed.
        <textarea className="mt-2 min-h-48 w-full rounded-md border border-line bg-elev p-3 font-mono text-sm text-fg" style={{ height }} value={value} onChange={(event) => onChange(event.target.value)} />
      </label>
    );
  }
  return <div ref={host} className="overflow-hidden rounded-md border border-line" style={{ height }} />;
}
