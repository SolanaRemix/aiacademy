import { createFileRoute } from "@tanstack/react-router";
import { ChallengePage } from "@/pages/studio";

export const Route = createFileRoute("/studio/$slug")({
  component: function ChallengeRoute() {
    const { slug } = Route.useParams();
    return <ChallengePage slug={slug} />;
  },
});
