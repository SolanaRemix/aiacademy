import { createFileRoute } from "@tanstack/react-router";
import { CoursePage } from "@/pages/catalog";

export const Route = createFileRoute("/courses/$slug")({
  component: function CourseRoute() {
    const { slug } = Route.useParams();
    return <CoursePage slug={slug} />;
  },
});
