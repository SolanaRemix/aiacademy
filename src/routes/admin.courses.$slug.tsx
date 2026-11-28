import { createFileRoute } from "@tanstack/react-router";
import { AdminCoursePage } from "@/pages/admin";

export const Route = createFileRoute("/admin/courses/$slug")({
  component: function AdminCourseRoute() {
    const { slug } = Route.useParams();
    return <AdminCoursePage slug={slug} />;
  },
});
