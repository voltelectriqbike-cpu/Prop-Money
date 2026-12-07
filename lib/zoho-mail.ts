import nodemailer from "nodemailer";
import { ImapFlow } from "imapflow";
import { siteConfig } from "@/src/config/site";
import type { ZohoDeliveryMeta } from "@/lib/inbox-store";

export interface ZohoConfigStatus {
  email: string;
  smtpHost: string;
  smtpPort: number;
  imapHost: string;
  imapPort: number;
  isConfigured: boolean;
}

export function getZohoConfig(): {
  email: string;
  password: string;
  smtpHost: string;
  smtpPort: number;
  imapHost: string;
  imapPort: number;
} {
  const email = process.env.ZOHO_EMAIL?.trim() || siteConfig.contact.email;
  const password = process.env.ZOHO_APP_PASSWORD?.trim() || "";
  const smtpHost = process.env.ZOHO_SMTP_HOST?.trim() || "smtp.zoho.com";
  const smtpPort = Number(process.env.ZOHO_SMTP_PORT?.trim() || "465") || 465;
  const imapHost = process.env.ZOHO_IMAP_HOST?.trim() || "imap.zoho.com";
  const imapPort = Number(process.env.ZOHO_IMAP_PORT?.trim() || "993") || 993;

  return { email, password, smtpHost, smtpPort, imapHost, imapPort };
}

export function getZohoConfigStatus(): ZohoConfigStatus {
  const cfg = getZohoConfig();
  return {
    email: cfg.email,
    smtpHost: cfg.smtpHost,
    smtpPort: cfg.smtpPort,
    imapHost: cfg.imapHost,
    imapPort: cfg.imapPort,
    isConfigured: Boolean(cfg.password),
  };
}

export function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildTransporter() {
  const cfg = getZohoConfig();
  if (!cfg.password) return null;

  return nodemailer.createTransport({
    host: cfg.smtpHost,
    port: cfg.smtpPort,
    secure: cfg.smtpPort === 465,
    auth: {
      user: cfg.email,
      pass: cfg.password,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
  });
}

export async function sendZohoFormNotification(params: {
  referenceId: string;
  subject: string;
  replyToName: string;
  replyToEmail: string;
  textBody: string;
  htmlBody: string;
  customerConfirmationSubject?: string;
  customerConfirmationText?: string;
  customerConfirmationHtml?: string;
}): Promise<ZohoDeliveryMeta> {
  const cfg = getZohoConfig();
  const transporter = buildTransporter();

  if (!transporter) {
    return {
      sent: false,
      mode: "app_only",
      host: cfg.smtpHost,
      error: "ZOHO_APP_PASSWORD is not configured in environment secrets; delivered directly to in-app inbox.",
    };
  }

  try {
    const safeSubject = stripHeaderNewlines(params.subject);
    const safeReplyEmail = stripHeaderNewlines(params.replyToEmail);
    const safeReplyName = stripHeaderNewlines(params.replyToName);

    const info = await transporter.sendMail({
      from: `"Prop Money Australia Forms" <${cfg.email}>`,
      to: cfg.email,
      replyTo: safeReplyName ? `"${safeReplyName.replace(/"/g, "")}" <${safeReplyEmail}>` : safeReplyEmail,
      subject: safeSubject,
      text: params.textBody,
      html: params.htmlBody,
    });

    // Send automatic confirmation copy to customer if requested
    if (
      params.customerConfirmationSubject &&
      params.customerConfirmationText &&
      safeReplyEmail
    ) {
      await transporter
        .sendMail({
          from: `"Prop Money Australia Sales" <${cfg.email}>`,
          to: safeReplyEmail,
          replyTo: cfg.email,
          subject: stripHeaderNewlines(params.customerConfirmationSubject),
          text: params.customerConfirmationText,
          html: params.customerConfirmationHtml || undefined,
        })
        .catch((err) => {
          console.warn("Customer confirmation email skipped/failed:", err?.message || err);
        });
    }

    return {
      sent: true,
      mode: "zoho_smtp",
      host: cfg.smtpHost,
      messageId: info.messageId,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown Zoho SMTP error";
    console.error("Zoho SMTP send error:", message);
    return {
      sent: false,
      mode: "app_only",
      host: cfg.smtpHost,
      error: message,
    };
  }
}

export async function sendZohoDirectEmail(params: {
  to: string;
  subject: string;
  text: string;
}): Promise<ZohoDeliveryMeta> {
  const cfg = getZohoConfig();
  const transporter = buildTransporter();

  if (!transporter) {
    return {
      sent: false,
      mode: "app_only",
      host: cfg.smtpHost,
      error: "ZOHO_APP_PASSWORD is not configured in environment secrets.",
    };
  }

  try {
    const info = await transporter.sendMail({
      from: `"Prop Money Australia" <${cfg.email}>`,
      to: stripHeaderNewlines(params.to),
      replyTo: cfg.email,
      subject: stripHeaderNewlines(params.subject),
      text: params.text,
    });

    return {
      sent: true,
      mode: "zoho_smtp",
      host: cfg.smtpHost,
      messageId: info.messageId,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send email via Zoho SMTP";
    return {
      sent: false,
      mode: "app_only",
      host: cfg.smtpHost,
      error: message,
    };
  }
}

export interface ImapFetchedEmail {
  messageId: string;
  fromName: string;
  fromEmail: string;
  toEmail: string;
  subject: string;
  textBody: string;
  date: string;
}

export async function fetchZohoImapMessages(limit = 15): Promise<{
  ok: boolean;
  emails: ImapFetchedEmail[];
  error?: string;
}> {
  const cfg = getZohoConfig();
  if (!cfg.password) {
    return {
      ok: false,
      emails: [],
      error: "ZOHO_APP_PASSWORD is not configured in environment secrets.",
    };
  }

  const client = new ImapFlow({
    host: cfg.imapHost,
    port: cfg.imapPort,
    secure: cfg.imapPort === 993,
    auth: {
      user: cfg.email,
      pass: cfg.password,
    },
    logger: false,
  });

  try {
    await client.connect();
    const lock = await client.getMailboxLock("INBOX");
    const results: ImapFetchedEmail[] = [];

    try {
      const total = client.mailbox && typeof client.mailbox === "object" ? client.mailbox.exists : 0;
      if (total > 0) {
        const start = Math.max(1, total - limit + 1);
        for await (const msg of client.fetch(`${start}:${total}`, {
          envelope: true,
          source: true,
        })) {
          const env = msg.envelope;
          const fromObj = env?.from?.[0];
          const toObj = env?.to?.[0];
          const rawSource = msg.source ? msg.source.toString("utf8") : "";

          // Extract plain text excerpt safely from raw MIME without HTML rendering
          const plainPreview = extractPlainTextFromMime(rawSource);

          results.push({
            messageId: env?.messageId || `zoho-uid-${msg.uid}`,
            fromName: fromObj?.name || fromObj?.address || "Unknown Sender",
            fromEmail: fromObj?.address || "",
            toEmail: toObj?.address || cfg.email,
            subject: env?.subject || "(No Subject)",
            textBody: plainPreview || "(Empty message body)",
            date: env?.date ? new Date(env.date).toISOString() : new Date().toISOString(),
          });
        }
      }
    } finally {
      lock.release();
    }

    await client.logout();
    return { ok: true, emails: results.reverse() };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to connect to Zoho IMAP";
    try {
      await client.logout();
    } catch {
      // ignore cleanup error
    }
    return { ok: false, emails: [], error: message };
  }
}

function extractPlainTextFromMime(raw: string): string {
  if (!raw) return "";
  // Split headers from body
  const splitIdx = raw.search(/\r?\n\r?\n/);
  const body = splitIdx >= 0 ? raw.slice(splitIdx + 2) : raw;

  // Try to isolate text/plain part if multipart
  const plainMatch = body.match(
    /Content-Type:\s*text\/plain[^\r\n]*\r?\n(?:[^\r\n]+\r?\n)*\r?\n([\s\S]*?)(?:\r?\n--[A-Za-z0-9'()+_,-./:=? ]+|$)/i
  );
  let text = plainMatch ? plainMatch[1] : body;

  // Strip HTML tags safely if body only contained HTML
  text = text.replace(/<[^>]+>/g, " ").replace(/\r\n/g, "\n").trim();
  if (text.length > 2000) {
    text = `${text.slice(0, 2000)}...`;
  }
  return text;
}
