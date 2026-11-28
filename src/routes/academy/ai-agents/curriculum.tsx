import { createFileRoute } from "@tanstack/react-router";
import { AgentsCurriculumPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/curriculum")({
  component: AgentsCurriculumPage,
});
