import { createFileRoute } from "@tanstack/react-router";
import { LabPage } from "@/pages/lab";

export const Route = createFileRoute("/lab")({ component: LabPage });
