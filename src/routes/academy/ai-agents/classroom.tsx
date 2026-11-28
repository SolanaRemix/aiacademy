import { createFileRoute } from "@tanstack/react-router";
import { AgentsClassroomPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/classroom")({
  component: AgentsClassroomPage,
});
