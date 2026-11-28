import { createFileRoute } from "@tanstack/react-router";
import { SchoolPage } from "@/pages/catalog";

export const Route = createFileRoute("/universities/$slug")({
  component: function SchoolRoute() {
    const { slug } = Route.useParams();
    return <SchoolPage slug={slug} />;
  },
});
