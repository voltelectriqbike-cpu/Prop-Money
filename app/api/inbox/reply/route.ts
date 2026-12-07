import { NextRequest, NextResponse } from "next/server";
import { verifyRequestAuth } from "@/lib/inbox-auth";
import { addInboxMessage, updateInboxMessageStatus } from "@/lib/inbox-store";
import { getZohoConfig, sendZohoDirectEmail } from "@/lib/zoho-mail";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  if (!verifyRequestAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      to?: unknown;
      subject?: unknown;
      text?: unknown;
      replyToMessageId?: unknown;
      referenceId?: unknown;
      isTest?: unknown;
    };

    const cfg = getZohoConfig();
    const isTest = Boolean(body.isTest);
    const to = isTest
      ? cfg.email
      : typeof body.to === "string"
        ? body.to.trim()
        : "";
    const subject =
      typeof body.subject === "string" ? body.subject.trim() : "";
    const text = typeof body.text === "string" ? body.text.trim() : "";
    const replyToMessageId =
      typeof body.replyToMessageId === "string"
        ? body.replyToMessageId.trim()
        : "";
    const referenceId =
      typeof body.referenceId === "string" && body.referenceId.trim()
        ? body.referenceId.trim()
        : `ZOHO-${Date.now()}`;

    if (!to || !EMAIL_REGEX.test(to)) {
      return NextResponse.json(
        { error: "A valid recipient email address is required." },
        { status: 400 }
      );
    }

    if (!subject || subject.length < 2) {
      return NextResponse.json(
        { error: "Subject is required." },
        { status: 400 }
      );
    }

    if (!text || text.length < 2) {
      return NextResponse.json(
        { error: "Message body cannot be empty." },
        { status: 400 }
      );
    }

    const delivery = await sendZohoDirectEmail({ to, subject, text });

    const saved = addInboxMessage({
      referenceId,
      type: "outbound_reply",
      direction: "outbound",
      fromName: "Prop Money Australia Sales",
      fromEmail: cfg.email,
      toEmail: to,
      subject,
      preview: text.slice(0, 140),
      bodyText: text,
      status: "read",
      zohoDelivery: delivery,
      metadata: isTest ? { kind: "Zoho SMTP Test" } : undefined,
    });

    if (replyToMessageId) {
      updateInboxMessageStatus(replyToMessageId, "replied");
    }

    return NextResponse.json({
      ok: true,
      delivery,
      message: saved,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
