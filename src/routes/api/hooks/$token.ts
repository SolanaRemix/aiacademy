import { createFileRoute } from "@tanstack/react-router";
import { receiveWebhook } from "@/lib/academy/visual.server";

export const Route = createFileRoute("/api/hooks/$token")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = new URL(request.url).pathname.split("/").filter(Boolean).pop() ?? "";
        if (!/^[a-f0-9]{48}$/.test(token)) return Response.json({ ok: false, error: "Unknown webhook." }, { status: 404 });
        const result = await receiveWebhook(token, (await request.text()).slice(0, 4000));
        return Response.json(result, { status: result.ok ? 200 : 404 });
      },
    },
  },
});
