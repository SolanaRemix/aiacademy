/** Pure learning rules. No database and no network. */

export const JOURNEY = [
  { key: "start", label: "Start here", detail: "Open the next unfinished lesson on a course you enrolled in." },
  { key: "watch", label: "Watch", detail: "A video plays only when an administrator saved an https link." },
  { key: "learn", label: "Learn", detail: "Read the lesson and the objective already stored on it." },
  { key: "cards", label: "Flashcards", detail: "Flip the lesson's practice question. The answer stays on the server until you flip." },
  { key: "practice", label: "Practice", detail: "Submit the knowledge check. The server grades it." },
  { key: "exam", label: "Take the test", detail: "The course exam is separate from the lesson check." },
  { key: "pass", label: "Pass and unlock", detail: "A pass is the stored score. A certificate still needs its existing rules." },
] as const;

export function lessonMedia(url: string): { state: "not_attached" | "ready" | "rejected"; href: string } {
  const trimmed = url.trim();
  if (!trimmed) return { state: "not_attached", href: "" };
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { state: "rejected", href: "" };
  }
  if (parsed.protocol !== "https:") return { state: "rejected", href: "" };
  if (parsed.username || parsed.password) return { state: "rejected", href: "" };
  if (parsed.href.length > 400) return { state: "rejected", href: "" };
  return { state: "ready", href: parsed.href };
}

export function reviewSchedule(previousDays: number, rating: "know" | "again", now = new Date()): { intervalDays: number; nextReviewAt: string } {
  const base = Number.isInteger(previousDays) && previousDays > 0 ? previousDays : 0;
  const intervalDays = rating === "again" ? 1 : Math.min(21, Math.max(1, base) * 2);
  return { intervalDays, nextReviewAt: new Date(now.getTime() + intervalDays * 86_400_000).toISOString() };
}

export function cardAwardKey(userId: string, questionId: number): string {
  return `card-know:${userId}:${questionId}`;
}
