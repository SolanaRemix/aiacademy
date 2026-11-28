import { createFileRoute } from "@tanstack/react-router";
import { NewsPage } from "@/pages/community";

export const Route = createFileRoute("/news")({ component: NewsPage });
