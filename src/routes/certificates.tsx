import { createFileRoute } from "@tanstack/react-router";
import { CertificatesPage } from "@/pages/records";

export const Route = createFileRoute("/certificates")({ component: CertificatesPage });
