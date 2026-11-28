import { createFileRoute } from "@tanstack/react-router";
import { AchievementsPage } from "@/pages/records";

export const Route = createFileRoute("/achievements")({ component: AchievementsPage });
