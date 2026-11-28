import { createFileRoute } from "@tanstack/react-router";
import { AdminFrame } from "@/pages/admin";
import { AdminXpPage } from "@/pages/v11";

export const Route = createFileRoute("/admin/xp")({
  component: () => (
    <AdminFrame>
      <AdminXpPage />
    </AdminFrame>
  ),
});
