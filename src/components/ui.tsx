import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "quiet" | "danger" }) {
  const styles = {
    primary: "btn-neon bg-primary text-primary-fg hover:brightness-110",
    ghost: "glass text-fg hover:shadow-lift",
    quiet: "bg-transparent text-fg hover:bg-surface-2",
    danger: "tone-red bg-danger text-danger-fg hover:brightness-110",
  }[variant];
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition duration-200 disabled:opacity-50 ${styles} ${className}`}
      {...props}
    />
  );
}

export function Card({ children, className = "", glow = false, tone }: { children: ReactNode; className?: string; glow?: boolean; tone?: "cyan" | "violet" | "green" | "orange" | "red" }) {
  const toneClass = tone ? `tone-${tone}` : "";
  return <section className={`glass rounded-lg p-4 ${glow ? "sheen-border glow-ring" : ""} ${toneClass} ${className}`}>{children}</section>;
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="text-muted">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  "min-h-11 w-full rounded-lg border border-line bg-elev/80 px-3 text-fg shadow-card outline-none backdrop-blur-md placeholder:text-faint focus:border-primary focus:shadow-lift";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "ok" | "warn" | "accent" | "danger" }) {
  const styles = {
    neutral: "bg-surface-2 text-muted",
    ok: "badge-ok",
    warn: "badge-warn",
    danger: "badge-danger",
    accent: "badge-accent",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${styles}`}>{children}</span>;
}

export function Empty({ title, body }: { title: string; body: string }) {
  return (
    <Card>
      <h2 className="text-lg text-fg">{title}</h2>
      <p className="mt-2 text-sm text-muted">{body}</p>
    </Card>
  );
}

export function Skeleton() {
  return <div className="h-28 animate-pulse rounded-lg bg-surface-2" />;
}

export function PageHeader({ kicker, title, lede }: { kicker?: string; title: string; lede?: string }) {
  return (
    <header className="mb-6 max-w-3xl">
      {kicker ? <p className="text-xs font-medium tracking-[0.22em] text-primary uppercase">{kicker}</p> : null}
      <h1 className="mt-1 text-3xl text-fg md:text-4xl">{title}</h1>
      <div className="title-flash mt-3" />
      {lede ? <p className="mt-3 text-base leading-relaxed text-muted">{lede}</p> : null}
    </header>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="text-sm font-medium text-primary underline-offset-4 hover:underline">
      {children}
    </Link>
  );
}

export function Prose({ text }: { text: string }) {
  const blocks = text.split(/\n\n+/);
  return (
    <div className="lesson-body space-y-4 text-base leading-relaxed text-fg">
      {blocks.map((block, index) => (
        <p key={index}>{block}</p>
      ))}
    </div>
  );
}
