import { createFileRoute } from "@tanstack/react-router";
import { CustomModelsSchoolPage } from "@/pages/models-v14";

export const Route = createFileRoute("/academy/custom-models/")({
  component: CustomModelsSchoolPage,
});
