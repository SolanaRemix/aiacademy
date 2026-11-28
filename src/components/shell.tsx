import { Link, useRouterState } from "@tanstack/react-router";
import {
  Award,
  BadgeCheck,
  Bot,
  BookOpen,
  ClipboardCheck,
  Compass,
  Cpu,
  FlaskConical,
  FolderKanban,
  Library,
  Menu,
  MessagesSquare,
  Newspaper,
  PenLine,
  Rocket,
  Settings,
  Shield,
  Terminal,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { openSession } from "@/lib/academy/fns";
import { STAFF_ROLES } from "@/lib/academy/rules";

const NAV = [
  { to: "/", label: "Home", icon: Compass },
  { to: "/learn", label: "My Learning", icon: BookOpen },
  { to: "/universities", label: "AI Universities", icon: Library },
  { to: "/academy/ai-agents", label: "Agent School", icon: Bot },
  { to: "/academy/custom-models", label: "Custom Models", icon: Cpu },
  { to: "/academy/saas-factory", label: "SaaS Factory", icon: Rocket },
  { to: "/models", label: "Model Center", icon: Cpu },
  { to: "/lab", label: "Prompt Laboratory", icon: FlaskConical },
  { to: "/studio", label: "Practice Studio", icon: PenLine },
  { to: "/projects", label: "AI Projects", icon: FolderKanban },
  { to: "/exams", label: "Exams & Challenges", icon: ClipboardCheck },
  { to: "/achievements", label: "Achievements", icon: Award },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/sandbox", label: "Developer Sandbox", icon: Terminal },
  { to: "/battle", label: "Prompt Battle", icon: PenLine },
  { to: "/certificates", label: "Certificates", icon: BadgeCheck },
  { to: "/community", label: "Community", icon: MessagesSquare },
  { to: "/news", label: "AI News", icon: Newspaper },
  { to: "/profile", label: "My Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

const MOBILE = [
  { to: "/", label: "Home", icon: Compass },
  { to: "/learn", label: "Learn", icon: BookOpen },
  { to: "/lab", label: "Practice", icon: FlaskConical },
  { to: "/achievements", label: "Achievements", icon: Award },
  { to: "/profile", label: "Profile", icon: UserRound },
] as const;

const MORE = [
  { to: "/universities", label: "AI Schools", icon: Library },
  { to: "/academy/ai-agents", label: "Agent School", icon: Bot },
  { to: "/academy/custom-models", label: "Custom Models", icon: Cpu },
  { to: "/academy/saas-factory", label: "SaaS Factory", icon: Rocket },
  { to: "/models", label: "Model Center", icon: Cpu },
  { to: "/lab", label: "Prompt Library", icon: FlaskConical },
  { to: "/projects", label: "AI Projects", icon: FolderKanban },
  { to: "/studio", label: "Practice Studio", icon: PenLine },
  { to: "/exams", label: "Exams", icon: ClipboardCheck },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/sandbox", label: "Sandbox", icon: Terminal },
  { to: "/battle", label: "Prompt Battle", icon: PenLine },
  { to: "/certificates", label: "Certificates", icon: BadgeCheck },
  { to: "/community", label: "Community", icon: MessagesSquare },
  { to: "/news", label: "Knowledge Radar", icon: Newspaper },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [more, setMore] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;
    openSession({ data: user.displayName ?? "" })
      .then((result) => {
        if (!cancelled) {
          setRole(result.profile.role);
          document.documentElement.dataset.theme = result.profile.theme || "dark";
        }
      })
      .catch(() => {
        if (!cancelled) setRole(null);
      });
    return () => {
      cancelled = true;
    };
  }, [user?.id, user?.displayName]);

  const staff = role ? STAFF_ROLES.includes(role as (typeof STAFF_ROLES)[number]) : false;

  return (
    <div className="app-layer min-h-screen text-fg">
      <div className="md:grid md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="glass sticky top-0 hidden h-screen flex-col border-r border-line px-3 py-4 md:flex">
          <Link to="/" className="px-2">
            <p className="font-display text-lg leading-none">GODS</p>
            <p className="mt-1 text-xs tracking-widest text-muted">AI ACADEMY</p>
          </Link>
          <nav className="mt-6 flex-1 space-y-1 overflow-y-auto" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} label={item.label} icon={item.icon} active={isActive(path, item.to)} />
            ))}
            {staff ? <NavLink to="/admin" label="Administration" icon={Shield} active={path.startsWith("/admin")} /> : null}
          </nav>
          <AuthSlot pending={isPending} signedIn={Boolean(user)} />
        </aside>
        <div className="min-w-0">
          <header className="pt-safe flash-edge glass sticky top-0 z-20 flex items-center justify-between px-4 py-3 md:hidden">
            <div className="flex items-center gap-2">
              <button type="button" className="inline-flex size-11 items-center justify-center rounded-md" onClick={() => setMore(true)} aria-label="Open menu">
                <Menu className="size-5" />
              </button>
              <Link to="/">
                <span className="font-display text-base">GODS AI</span>
              </Link>
            </div>
            <AuthSlot pending={isPending} signedIn={Boolean(user)} compact />
          </header>
          <main className="mx-auto w-full max-w-5xl px-4 py-6 pb-28 md:px-8 md:py-8 md:pb-10">{children}</main>
        </div>
      </div>
      <nav className="tabbar glass md:hidden" aria-label="Mobile">
        <ul className="grid grid-cols-5">
          {MOBILE.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className={`flex min-h-14 flex-col items-center justify-center gap-1 px-1 text-center text-xs leading-tight ${isActive(path, item.to) ? "tab-active" : "text-muted"}`}>
                <item.icon className="size-5" aria-hidden />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {more ? (
        <div className="fixed inset-0 z-40 bg-bg/80 md:hidden" role="dialog" aria-modal="true" aria-label="More destinations">
          <div className="glass absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-lg p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg">Navigate</h2>
              <button type="button" className="inline-flex size-11 items-center justify-center" onClick={() => setMore(false)} aria-label="Close">
                <X className="size-5" />
              </button>
            </div>
            <div className="grid gap-1">
              {MORE.map((item) => (
                <Link key={item.label} to={item.to} onClick={() => setMore(false)} className="flex min-h-11 items-center gap-3 rounded-md px-2 text-sm hover:bg-surface-2">
                  <item.icon className="size-4 text-muted" aria-hidden />
                  {item.label}
                </Link>
              ))}
              {staff ? (
                <Link to="/admin" onClick={() => setMore(false)} className="flex min-h-11 items-center gap-3 rounded-md px-2 text-sm">
                  <Shield className="size-4 text-muted" aria-hidden />
                  Administration
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function isActive(path: string, to: string) {
  if (to === "/") return path === "/";
  if (to === "/learn") return path === "/learn" || path.startsWith("/courses") || path.startsWith("/lessons");
  if (to === "/lab") return path === "/lab" || path.startsWith("/studio");
  if (to === "/academy/ai-agents") return path.startsWith("/academy/ai-agents");
  return path === to || path.startsWith(`${to}/`);
}

function NavLink({ to, label, icon: Icon, active }: { to: string; label: string; icon: typeof Compass; active: boolean }) {
  return (
    <Link to={to} className={`flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm ${active ? "nav-active" : "text-muted hover:bg-surface hover:text-fg"}`}>
      <Icon className="size-4 shrink-0" aria-hidden />
      <span className="truncate">{label}</span>
    </Link>
  );
}

function AuthSlot({ pending, signedIn, compact = false }: { pending: boolean; signedIn: boolean; compact?: boolean }) {
  if (pending) return <div className="h-8 w-8 animate-pulse rounded-full bg-surface-2" />;
  if (signedIn) return <UserButton />;
  return (
    <Link to="/login" className={`btn-neon inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-fg ${compact ? "" : "w-full"}`}>
      Sign in
    </Link>
  );
}
