import { createFileRoute } from "@tanstack/react-router";
import { WorkflowStudioPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/workflows")({
  component: WorkflowStudioPage,
});
