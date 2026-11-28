import { createFileRoute } from "@tanstack/react-router";
import { SaasStudioPage } from "@/pages/saas-v15";

export const Route = createFileRoute("/academy/saas-factory/studio")({
  component: SaasStudioPage,
});
