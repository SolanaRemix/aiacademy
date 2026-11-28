import { createFileRoute } from "@tanstack/react-router";
import { SandboxPage } from "@/pages/v11";

export const Route = createFileRoute("/sandbox")({ component: SandboxPage });
