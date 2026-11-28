import { createFileRoute } from "@tanstack/react-router";
import { UniversitiesPage } from "@/pages/catalog";

export const Route = createFileRoute("/universities/")({ component: UniversitiesPage });
