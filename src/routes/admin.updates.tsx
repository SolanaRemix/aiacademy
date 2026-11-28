import { createFileRoute } from "@tanstack/react-router";
import { AdminUpdatesPage } from "@/pages/admin";

export const Route = createFileRoute("/admin/updates")({ component: AdminUpdatesPage });
