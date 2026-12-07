import { NextRequest, NextResponse } from "next/server";
import { verifyRequestAuth } from "@/lib/inbox-auth";
import { addInboxMessage, listInboxMessages } from "@/lib/inbox-store";
import { fetchZohoImapMessages } from "@/lib/zoho-mail";

export async function POST(request: NextRequest) {
  if (!verifyRequestAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await fetchZohoImapMessages(20);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error || "Zoho IMAP sync failed." },
      { status: 400 }
    );
  }

  const existingIds = new Set(
    listInboxMessages()
      .map((m) => m.zohoDelivery?.messageId)
      .filter(Boolean)
  );

  let importedCount = 0;
  for (const email of result.emails) {
    if (existingIds.has(email.messageId)) continue;
    addInboxMessage({
      referenceId: "ZOHO-IMAP",
      type: "zoho_imap",
      direction: "inbound",
      fromName: email.fromName,
      fromEmail: email.fromEmail,
      toEmail: email.toEmail,
      subject: email.subject,
      preview: email.textBody.slice(0, 140),
      bodyText: email.textBody,
      status: "unread",
      zohoDelivery: {
        sent: true,
        mode: "zoho_imap",
        messageId: email.messageId,
      },
      createdAt: email.date,
    });
    importedCount++;
  }

  return NextResponse.json({
    ok: true,
    fetched: result.emails.length,
    imported: importedCount,
  });
}
