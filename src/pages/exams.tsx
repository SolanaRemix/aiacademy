import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Gate } from "@/components/gate";
import { Shell } from "@/components/shell";
import { Button, Card, Empty, PageHeader, Skeleton } from "@/components/ui";
import { finishExam, getExams, openExam } from "@/lib/academy/fns";

export function ExamsPage() {
  return <Gate><List /></Gate>;
}

function List() {
  const [rows, setRows] = useState<Awaited<ReturnType<typeof getExams>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getExams().then(setRows).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load."));
  }, []);
  return (
    <Shell>
      <PageHeader kicker="Assessment" title="Exams and challenges" lede="Five submitted attempts per exam. Explanations appear after you submit. Practical challenges live in the studio." />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {!rows && !error ? <Skeleton /> : null}
      <ul className="space-y-2">
        {(rows ?? []).map((exam) => (
          <li key={exam.course_slug}>
            <Link to="/exams/$slug" params={{ slug: exam.course_slug }} className="glass flex flex-col gap-1 rounded-lg px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span>{exam.title}</span>
              <span className="text-sm text-muted">{exam.attempts}/5 · best {exam.best ?? "—"} · pass {exam.pass_percent}%</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm"><Link to="/studio" className="text-primary">Open practice challenges</Link></p>
    </Shell>
  );
}

export function ExamPage({ slug }: { slug: string }) {
  return <Gate><Body slug={slug} /></Gate>;
}

function Body({ slug }: { slug: string }) {
  const [paper, setPaper] = useState<Extract<Awaited<ReturnType<typeof openExam>>, { ok: true }> | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<Extract<Awaited<ReturnType<typeof finishExam>>, { ok: true }> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <Shell>
      <PageHeader title="Examination" lede="The timer is enforced on the server with a short grace period. Leaving the page does not reveal the key." />
      {error ? <p className="mb-3 text-sm text-danger">{error}</p> : null}
      {!paper && !result ? (
        <Button disabled={busy} onClick={() => {
          setBusy(true);
          openExam({ data: slug }).then((response) => {
            if (!response.ok) setError(response.error);
            else {
              setPaper(response);
              setAnswers(response.questions.map(() => -1));
            }
          }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not open.")).finally(() => setBusy(false));
        }}>Start attempt</Button>
      ) : null}
      {paper && !result ? (
        <form className="space-y-4" onSubmit={(event) => {
          event.preventDefault();
          if (answers.some((value) => value < 0) || !paper.attemptId) {
            setError("Answer every question.");
            return;
          }
          setBusy(true);
          finishExam({ data: { attemptId: paper.attemptId, answers } }).then((response) => {
            if (!response.ok) setError(response.error);
            else setResult(response);
          }).finally(() => setBusy(false));
        }}>
          <p className="text-sm text-muted">{paper.minutes} minutes · pass {paper.passPercent}%</p>
          {paper.questions.map((question, index) => (
            <Card key={question.id}>
              <p className="text-sm">{question.prompt}</p>
              <div className="mt-2 space-y-2">
                {question.choices.map((choice, choiceIndex) => (
                  <label key={choice} className="flex min-h-11 items-start gap-3 text-sm">
                    <input type="radio" name={`q-${question.id}`} className="mt-1" checked={answers[index] === choiceIndex} onChange={() => setAnswers((current) => current.map((value, item) => item === index ? choiceIndex : value))} />
                    <span>{choice}</span>
                  </label>
                ))}
              </div>
            </Card>
          ))}
          <Button type="submit" disabled={busy}>Submit examination</Button>
        </form>
      ) : null}
      {result ? (
        <Card>
          <h2 className="text-xl">{result.passed ? "Passed" : "Not passed"} · {result.percent}%</h2>
          {result.late ? <p className="mt-2 text-sm text-warn">Submitted after the time limit, so it cannot pass.</p> : null}
          <ul className="mt-4 space-y-3 text-sm">
            {result.review.map((item) => (
              <li key={item.prompt}><p>{item.correct ? "Correct" : "Incorrect"} · {item.prompt}</p><p className="text-muted">{item.explanation}</p></li>
            ))}
          </ul>
        </Card>
      ) : null}
      {!paper && !result && !error ? <div className="mt-6"><Empty title="Ready when you are" body="Start an attempt when you have a quiet block of time." /></div> : null}
    </Shell>
  );
}
