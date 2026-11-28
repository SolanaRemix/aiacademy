import { createFileRoute } from "@tanstack/react-router";
import { DeploymentLabPage } from "@/pages/engineering";

export const Route = createFileRoute("/academy/ai-agents/deployment-lab")({
  component: DeploymentLabPage,
});
