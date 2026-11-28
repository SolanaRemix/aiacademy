import { createFileRoute } from "@tanstack/react-router";
import { CustomModelsStudioPage } from "@/pages/models-v14";

export const Route = createFileRoute("/academy/custom-models/studio")({
  component: CustomModelsStudioPage,
});
