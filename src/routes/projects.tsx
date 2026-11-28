import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/pages/records";

export const Route = createFileRoute("/projects")({ component: ProjectsPage });
