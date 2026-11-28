import { createFileRoute } from "@tanstack/react-router";
import { LessonPage } from "@/pages/lesson";

export const Route = createFileRoute("/lessons/$courseSlug/$lessonSlug")({
  component: function LessonRoute() {
    const { courseSlug, lessonSlug } = Route.useParams();
    return <LessonPage courseSlug={courseSlug} lessonSlug={lessonSlug} />;
  },
});
