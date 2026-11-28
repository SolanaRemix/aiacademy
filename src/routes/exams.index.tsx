import { createFileRoute } from "@tanstack/react-router";
import { ExamsPage } from "@/pages/exams";

export const Route = createFileRoute("/exams/")({ component: ExamsPage });
