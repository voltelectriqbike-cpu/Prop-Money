import { NextRequest } from "next/server";
import { verifyRequestAuth } from "@/lib/inbox-auth";
import { inboxEmitter, type InboxMessage } from "@/lib/inbox-store";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!verifyRequestAuth(request)) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      const sendEvent = (event: string, data: unknown) => {
        try {
          controller.enqueue(
            encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
          );
        } catch {
          // Stream already closed
        }
      };

      sendEvent("connected", { timestamp: new Date().toISOString() });

      const onNew = (msg: InboxMessage) => sendEvent("new-message", msg);
      const onUpdate = (msg: InboxMessage) => sendEvent("update-message", msg);
      const onDelete = (payload: { id: string }) =>
        sendEvent("delete-message", payload);

      inboxEmitter.on("new-message", onNew);
      inboxEmitter.on("update-message", onUpdate);
      inboxEmitter.on("delete-message", onDelete);

      const keepAlive = setInterval(() => {
        sendEvent("ping", { ts: Date.now() });
      }, 20000);

      const cleanup = () => {
        clearInterval(keepAlive);
        inboxEmitter.off("new-message", onNew);
        inboxEmitter.off("update-message", onUpdate);
        inboxEmitter.off("delete-message", onDelete);
        try {
          controller.close();
        } catch {
          // ignore
        }
      };

      request.signal.addEventListener("abort", cleanup);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
