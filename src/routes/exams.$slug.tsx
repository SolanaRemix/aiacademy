import { createFileRoute } from "@tanstack/react-router";
import { ExamPage } from "@/pages/exams";

export const Route = createFileRoute("/exams/$slug")({
  component: function ExamRoute() {
    const { slug } = Route.useParams();
    return <ExamPage slug={slug} />;
  },
});
