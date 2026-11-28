import { createFileRoute } from "@tanstack/react-router";
import { VerifyPage } from "@/pages/verify";

export const Route = createFileRoute("/verify/$number")({
  component: function VerifyRoute() {
    const { number } = Route.useParams();
    return <VerifyPage number={number} />;
  },
});
