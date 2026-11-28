import { createFileRoute } from "@tanstack/react-router";
import { ModelEngineeringPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/model-engineering")({
  component: ModelEngineeringPage,
});
