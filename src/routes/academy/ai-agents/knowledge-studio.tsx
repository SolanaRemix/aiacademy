import { createFileRoute } from "@tanstack/react-router";
import { KnowledgeStudioPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/knowledge-studio")({
  component: KnowledgeStudioPage,
});
