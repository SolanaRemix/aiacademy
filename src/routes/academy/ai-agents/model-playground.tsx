import { createFileRoute } from "@tanstack/react-router";
import { ModelPlaygroundPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/model-playground")({
  component: ModelPlaygroundPage,
});
