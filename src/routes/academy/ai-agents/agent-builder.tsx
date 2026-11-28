import { createFileRoute } from "@tanstack/react-router";
import { AgentBuilderPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/agent-builder")({
  component: AgentBuilderPage,
});
