import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Button, Card, Empty, PageHeader, Prose, Skeleton } from "@/components/ui";
import { getLesson, revealLessonCard, reviewLessonCard, submitLessonCheck, tutorAsk } from "@/lib/academy/fns";

export function LessonPage({ courseSlug, lessonSlug }: { courseSlug: string; lessonSlug: string }) {
  return (
    <Gate>
      <LessonBody courseSlug={courseSlug} lessonSlug={lessonSlug} />
    </Gate>
  );
}

function LessonBody({ courseSlug, lessonSlug }: { courseSlug: string; lessonSlug: string }) {
  const [data, setData] = useState<Awaited<ReturnType<typeof getLesson>> | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [choice, setChoice] = useState<number | null>(null);
  const [result, setResult] = useState<{ correct: boolean; explanation: string } | null>(null);
  const [question, setQuestion] = useState("");
  const [tutor, setTutor] = useState<string | null>(null);
  const [tutorError, setTutorError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cardBack, setCardBack] = useState<{ explanation: string; answer: string } | null>(null);
  const [cardNote, setCardNote] = useState<string | null>(null);

  useEffect(() => {
    setResult(null);
    setChoice(null);
    getLesson({ data: { course: courseSlug, lesson: lessonSlug } })
      .then(setData)
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, [courseSlug, lessonSlug]);

  return (
    <Shell>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!data && !error ? <Skeleton /> : null}
      {data === null ? <Empty title="Lesson not found" body="This lesson is not in a published course." /> : null}
      {data && !data.allowed ? (
        <Empty title="Plan required" body={`${data.course.title} is on the ${data.course.tier} plan. Request it in Settings. A card is not charged on that click.`} />
      ) : null}
      {data && data.allowed ? (
        <>
          <p className="text-sm text-muted"><Link to="/courses/$slug" params={{ slug: courseSlug }} className="text-primary">{data.course.title}</Link></p>
          <PageHeader title={data.lesson.title} lede={data.lesson.objectives} />
          <p className="mb-3 text-sm text-muted">You are on Learn. Watch only if a video is attached, then use the flashcard and the knowledge check. The next lesson is at the bottom.</p>
          <Card>
            <h2 className="text-lg">Watch</h2>
            {data.media.state === "ready" ? (
              <video className="mt-3 w-full rounded-lg" controls src={data.media.href} />
            ) : (
              <p className="mt-2 text-sm text-muted">No video is attached to this lesson. Read the text below. An administrator can add an https link later.</p>
            )}
          </Card>
          <Card className="mt-4"><Prose text={data.lesson.body} /></Card>
          {data.question ? (
            <Card className="mt-4">
              <h2 className="text-lg">Knowledge check</h2>
              <p className="mt-2 text-sm">{data.question.prompt}</p>
              <div className="mt-3 space-y-2">
                {data.question.choices.map((option, index) => (
                  <label key={option} className="flex min-h-11 items-start gap-3 rounded-md bg-elev px-3 py-2 text-sm">
                    <input type="radio" name="check" className="mt-1" checked={choice === index} onChange={() => setChoice(index)} />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <Button
                className="mt-4"
                disabled={choice === null || busy}
                onClick={() => {
                  if (choice === null) return;
                  setBusy(true);
                  submitLessonCheck({ data: { lessonId: data.lesson.id, choice } })
                    .then((response) => {
                      if (!response.ok) setError(response.error);
                      else setResult({ correct: response.correct, explanation: response.explanation });
                    })
                    .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not grade."))
                    .finally(() => setBusy(false));
                }}
              >
                Submit check
              </Button>
              {result ? <p className={`mt-3 text-sm ${result.correct ? "text-ok" : "text-warn"}`}>{result.correct ? "Correct. Lesson marked complete." : "Not yet. You can try again."} {result.explanation}</p> : null}
              {data.completed && !result ? <p className="mt-3 text-sm text-ok">You already completed this lesson.</p> : null}
            </Card>
          ) : null}
          {data.question ? (
            <Card className="mt-4">
              <h2 className="text-lg">Flashcard</h2>
              <p className="mt-1 text-sm text-muted">Tap to reveal the stored explanation. This is practice, not the exam, and it does not mark the lesson complete.</p>
              <button
                type="button"
                className="mt-3 min-h-28 w-full rounded-xl border border-line bg-elev px-4 py-4 text-left text-sm"
                onClick={() => {
                  if (!data.question || cardBack) return;
                  setBusy(true);
                  revealLessonCard({ data: data.question.id })
                    .then((response) => {
                      if (!response.ok) setCardNote(response.error);
                      else setCardBack({ explanation: response.explanation, answer: response.answer });
                    })
                    .catch((reason: unknown) => setCardNote(reason instanceof Error ? reason.message : "Could not reveal."))
                    .finally(() => setBusy(false));
                }}
              >
                <span className="text-xs tracking-widest text-accent uppercase">{cardBack ? "Answer" : "Question"}</span>
                <span className="mt-2 block">{cardBack ? cardBack.answer : data.question.prompt}</span>
                {cardBack ? <span className="mt-2 block text-muted">{cardBack.explanation}</span> : <span className="mt-2 block text-muted">Tap to flip</span>}
              </button>
              {cardBack ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button disabled={busy} onClick={() => {
                    if (!data.question) return;
                    setBusy(true);
                    reviewLessonCard({ data: { questionId: data.question.id, rating: "know" } })
                      .then((response) => setCardNote(response.ok ? `Saved. Review again in ${response.intervalDays} days.${response.awarded ? " 2 XP awarded once." : " No extra XP."}` : response.error))
                      .catch((reason: unknown) => setCardNote(reason instanceof Error ? reason.message : "Could not save."))
                      .finally(() => setBusy(false));
                  }}>Know it</Button>
                  <Button variant="ghost" disabled={busy} onClick={() => {
                    if (!data.question) return;
                    setBusy(true);
                    reviewLessonCard({ data: { questionId: data.question.id, rating: "again" } })
                      .then((response) => setCardNote(response.ok ? "Saved for tomorrow. No XP for a miss." : response.error))
                      .catch((reason: unknown) => setCardNote(reason instanceof Error ? reason.message : "Could not save."))
                      .finally(() => setBusy(false));
                  }}>Need practice</Button>
                </div>
              ) : null}
              {cardNote ? <p className="mt-3 text-sm">{cardNote}</p> : null}
            </Card>
          ) : null}
          <Card className="mt-4">
            <h2 className="text-lg">Tutor</h2>
            <p className="mt-1 text-sm text-muted">Asks grok-4.5 with this lesson as context. It will not run during an open examination.</p>
            <textarea value={question} onChange={(event) => setQuestion(event.target.value)} className="mt-3 min-h-24 w-full rounded-md border border-line bg-elev p-3 text-sm" placeholder="Ask about this lesson" />
            <Button
              className="mt-3"
              disabled={question.trim().length < 3 || busy}
              onClick={() => {
                setBusy(true);
                setTutor(null);
                setTutorError(null);
                tutorAsk({ data: { courseSlug, lessonSlug, question } })
                  .then((response) => {
                    if (!response.ok) setTutorError(response.error);
                    else setTutor(`${response.grounding}\n\n${response.text}`);
                  })
                  .catch((reason: unknown) => setTutorError(reason instanceof Error ? reason.message : "Tutor failed."))
                  .finally(() => setBusy(false));
              }}
            >
              Ask the tutor
            </Button>
            {tutorError ? <p className="mt-3 text-sm text-warn">{tutorError}</p> : null}
            {tutor ? <p className="mt-3 text-sm whitespace-pre-wrap leading-relaxed">{tutor}</p> : null}
          </Card>
          <div className="mt-4 flex justify-between gap-3 text-sm">
            {data.previous ? <Link to="/lessons/$courseSlug/$lessonSlug" params={{ courseSlug, lessonSlug: data.previous.slug }} className="text-primary">Previous</Link> : <span />}
            {data.next ? <Link to="/lessons/$courseSlug/$lessonSlug" params={{ courseSlug, lessonSlug: data.next.slug }} className="text-primary">Next lesson</Link> : <Link to="/exams/$slug" params={{ slug: courseSlug }} className="text-primary">Go to exam</Link>}
          </div>
        </>
      ) : null}
    </Shell>
  );
}
