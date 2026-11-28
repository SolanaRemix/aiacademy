import { createFileRoute } from "@tanstack/react-router";
import { AgentsSchoolPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/")({
  component: AgentsSchoolPage,
});
