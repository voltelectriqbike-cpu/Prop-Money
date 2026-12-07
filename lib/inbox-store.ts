import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { EventEmitter } from "node:events";

export type InboxMessageType =
  | "contact_inquiry"
  | "checkout_order"
  | "zoho_imap"
  | "outbound_reply";

export interface ZohoDeliveryMeta {
  sent: boolean;
  mode: "zoho_smtp" | "app_only" | "zoho_imap";
  host?: string;
  messageId?: string;
  error?: string;
}

export interface InboxMessage {
  id: string;
  referenceId: string;
  type: InboxMessageType;
  direction: "inbound" | "outbound";
  fromName: string;
  fromEmail: string;
  toEmail: string;
  subject: string;
  preview: string;
  bodyText: string;
  status: "unread" | "read" | "replied";
  zohoDelivery: ZohoDeliveryMeta;
  metadata?: Record<string, string | number>;
  createdAt: string;
}

const DATA_DIR = path.resolve(process.cwd(), ".pma-data");
const MESSAGES_FILE = path.resolve(DATA_DIR, "inbox-messages.json");

type GlobalWithInbox = typeof globalThis & {
  __pmaInboxEmitter?: EventEmitter;
};

function getEmitter(): EventEmitter {
  const g = globalThis as GlobalWithInbox;
  if (!g.__pmaInboxEmitter) {
    g.__pmaInboxEmitter = new EventEmitter();
    g.__pmaInboxEmitter.setMaxListeners(100);
  }
  return g.__pmaInboxEmitter;
}

export const inboxEmitter = getEmitter();

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function readMessagesFromDisk(): InboxMessage[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(MESSAGES_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(MESSAGES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as InboxMessage[]) : [];
  } catch (err) {
    console.error("Failed to read inbox messages:", err);
    return [];
  }
}

function writeMessagesToDisk(messages: InboxMessage[]): void {
  try {
    ensureDataDir();
    const tmpFile = `${MESSAGES_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(messages.slice(0, 500), null, 2), {
      encoding: "utf8",
      mode: 0o600,
    });
    fs.renameSync(tmpFile, MESSAGES_FILE);
  } catch (err) {
    console.error("Failed to write inbox messages:", err);
  }
}

export function listInboxMessages(): InboxMessage[] {
  const messages = readMessagesFromDisk();
  return messages.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function addInboxMessage(
  input: Omit<InboxMessage, "id" | "createdAt"> & { createdAt?: string }
): InboxMessage {
  const messages = readMessagesFromDisk();

  // Deduplicate synced IMAP messages by Zoho messageId if already stored
  if (input.zohoDelivery?.messageId) {
    const existing = messages.find(
      (m) => m.zohoDelivery?.messageId === input.zohoDelivery.messageId
    );
    if (existing) {
      return existing;
    }
  }

  const msg: InboxMessage = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: input.createdAt || new Date().toISOString(),
  };

  messages.unshift(msg);
  writeMessagesToDisk(messages);
  inboxEmitter.emit("new-message", msg);
  return msg;
}

export function updateInboxMessageStatus(
  id: string,
  status: InboxMessage["status"]
): InboxMessage | null {
  const messages = readMessagesFromDisk();
  const idx = messages.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  messages[idx] = { ...messages[idx], status };
  writeMessagesToDisk(messages);
  inboxEmitter.emit("update-message", messages[idx]);
  return messages[idx];
}

export function deleteInboxMessage(id: string): boolean {
  const messages = readMessagesFromDisk();
  const next = messages.filter((m) => m.id !== id);
  if (next.length === messages.length) return false;
  writeMessagesToDisk(next);
  inboxEmitter.emit("delete-message", { id });
  return true;
}
