import { createFileRoute } from "@tanstack/react-router";
import { AgentsProjectsPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/projects")({
  component: AgentsProjectsPage,
});
