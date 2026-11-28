import { createFileRoute } from "@tanstack/react-router";
import { MarketplacePage } from "@/pages/marketplace";

export const Route = createFileRoute("/academy/ai-agents/marketplace")({
  component: MarketplacePage,
});
