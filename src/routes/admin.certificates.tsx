import { createFileRoute } from "@tanstack/react-router";
import { AdminCertificatesPage } from "@/pages/admin";

export const Route = createFileRoute("/admin/certificates")({ component: AdminCertificatesPage });
