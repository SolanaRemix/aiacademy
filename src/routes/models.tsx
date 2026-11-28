import { createFileRoute } from "@tanstack/react-router";
import { ModelsPage } from "@/pages/community";

export const Route = createFileRoute("/models")({ component: ModelsPage });
