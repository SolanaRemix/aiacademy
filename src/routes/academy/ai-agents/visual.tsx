import { createFileRoute } from "@tanstack/react-router";
import { VisualStudioPage } from "@/pages/visual";

export const Route = createFileRoute("/academy/ai-agents/visual")({
  validateSearch: (search: Record<string, unknown>) => ({ flow: Number(search.flow) || 0 }),
  component: function VisualRoute() {
    const { flow } = Route.useSearch();
    return <VisualStudioPage initialId={flow} />;
  },
});
