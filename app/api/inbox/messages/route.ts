import { NextRequest, NextResponse } from "next/server";
import { verifyRequestAuth } from "@/lib/inbox-auth";
import {
  deleteInboxMessage,
  listInboxMessages,
  updateInboxMessageStatus,
  type InboxMessage,
} from "@/lib/inbox-store";
import { getZohoConfigStatus } from "@/lib/zoho-mail";

export async function GET(request: NextRequest) {
  if (!verifyRequestAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const messages = listInboxMessages();
  const unreadCount = messages.filter((m) => m.status === "unread").length;

  return NextResponse.json({
    messages,
    unreadCount,
    zohoStatus: getZohoConfigStatus(),
  });
}

export async function PATCH(request: NextRequest) {
  if (!verifyRequestAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: unknown; status?: unknown };
    const id = typeof body.id === "string" ? body.id.trim() : "";
    const status = typeof body.status === "string" ? body.status : "";

    if (
      !id ||
      (status !== "unread" && status !== "read" && status !== "replied")
    ) {
      return NextResponse.json(
        { error: "Valid message id and status are required." },
        { status: 400 }
      );
    }

    const updated = updateInboxMessageStatus(
      id,
      status as InboxMessage["status"]
    );
    if (!updated) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    return NextResponse.json({ message: updated });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!verifyRequestAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: unknown };
    const id = typeof body.id === "string" ? body.id.trim() : "";
    if (!id) {
      return NextResponse.json(
        { error: "Message id is required." },
        { status: 400 }
      );
    }

    const deleted = deleteInboxMessage(id);
    if (!deleted) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
