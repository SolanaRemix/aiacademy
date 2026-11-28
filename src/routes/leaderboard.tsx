import { createFileRoute } from "@tanstack/react-router";
import { LeaderboardPage } from "@/pages/v11";

export const Route = createFileRoute("/leaderboard")({ component: LeaderboardPage });
