import { createFileRoute } from "@tanstack/react-router";
import { PublicProfilePage } from "@/pages/v11";

export const Route = createFileRoute("/profile/$username")({
  component: PublicProfile,
});

function PublicProfile() {
  const { username } = Route.useParams();
  return <PublicProfilePage username={username} />;
}
