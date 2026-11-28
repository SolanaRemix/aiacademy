import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/academy/ai-agents")({
  component: () => <Outlet />,
});
