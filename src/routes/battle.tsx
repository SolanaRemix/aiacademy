import { createFileRoute } from "@tanstack/react-router";
import { BattlePage } from "@/pages/v11";

export const Route = createFileRoute("/battle")({ component: BattlePage });
