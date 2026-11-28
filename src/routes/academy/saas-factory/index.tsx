import { createFileRoute } from "@tanstack/react-router";
import { SaasSchoolPage } from "@/pages/saas-v15";

export const Route = createFileRoute("/academy/saas-factory/")({
  component: SaasSchoolPage,
});
