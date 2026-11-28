import { createFileRoute } from "@tanstack/react-router";
import { AdminEngineeringPage } from "@/pages/engineering";

export const Route = createFileRoute("/admin/engineering")({
  component: AdminEngineeringPage,
});
