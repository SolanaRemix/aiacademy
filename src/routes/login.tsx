import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";
import { inputClass } from "@/components/ui";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<"in" | "up">("up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const result = mode === "up"
      ? await authClient.signUp.email({ email, password, name, callbackURL: "/" })
      : await authClient.signIn.email({ email, password, callbackURL: "/" });
    setBusy(false);
    if (result.error) {
      setError(result.error.message ?? "Could not sign in.");
      return;
    }
    await router.invalidate();
    await router.navigate({ to: "/" });
  }

  return (
    <main className="app-layer grid min-h-screen place-items-center px-4 py-10 text-fg">
      <div className="glass sheen-border glow-ring w-full max-w-md rounded-lg p-6">
        <p className="text-xs tracking-widest text-accent uppercase">GODS AI Academy</p>
        <h1 className="mt-2 font-display text-3xl">Sign in</h1>
        <p className="mt-2 text-sm text-muted">Google, X, or an email and password stored by this academy. No other providers are offered.</p>
        {authEnabled ? (
          <div className="mt-5 space-y-2">
            {GROK_PROVIDERS.map((provider) => (
              <button key={provider.providerId} type="button" className="flex min-h-11 w-full items-center justify-center rounded-md bg-elev px-4 text-sm" onClick={() => signIn(provider.providerId, { callbackURL: "/" })}>
                Continue with {provider.label}
              </button>
            ))}
          </div>
        ) : <p className="mt-4 text-sm text-muted">Sign-in is disabled.</p>}
        <form className="mt-6 space-y-3" onSubmit={submit}>
          {mode === "up" ? <input className={inputClass} placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} required /> : null}
          <input className={inputClass} type="email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <input className={inputClass} type="password" placeholder="Password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} required />
          {error ? <p className="text-sm text-danger">{error}</p> : null}
          <button type="submit" disabled={busy} className="btn-neon flex min-h-11 w-full items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-fg">{mode === "up" ? "Create account" : "Sign in with email"}</button>
        </form>
        <button type="button" className="mt-4 min-h-11 text-sm text-primary" onClick={() => setMode(mode === "up" ? "in" : "up")}>{mode === "up" ? "I already have an account" : "Create an account"}</button>
      </div>
    </main>
  );
}