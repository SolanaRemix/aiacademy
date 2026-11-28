import { createFileRoute } from "@tanstack/react-router";
import { AdminReviewsPage } from "@/pages/admin";

export const Route = createFileRoute("/admin/reviews")({ component: AdminReviewsPage });
