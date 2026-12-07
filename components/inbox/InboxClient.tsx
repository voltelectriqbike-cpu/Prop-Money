"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Mail,
  Lock,
  ShieldCheck,
  RefreshCw,
  Send,
  CheckCircle2,
  AlertCircle,
  Inbox,
  ShoppingBag,
  MessageSquare,
  Trash2,
  LogOut,
  Wifi,
  WifiOff,
  Loader2,
  MailOpen,
  Server,
} from "lucide-react";
import type { InboxMessage } from "@/lib/inbox-store";
import type { ZohoConfigStatus } from "@/lib/zoho-mail";

type FilterTab = "all" | "unread" | "checkout_order" | "contact_inquiry" | "zoho_other";

interface AuthStatusResponse {
  configuredViaEnv: boolean;
  claimed: boolean;
  zohoStatus: ZohoConfigStatus;
}

export default function InboxClient() {
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [passcode, setPasscode] = useState("");
  const [confirmPasscode, setConfirmPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [zohoStatus, setZohoStatus] = useState<ZohoConfigStatus | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [streamConnected, setStreamConnected] = useState(false);
  const [liveBanner, setLiveBanner] = useState<string | null>(null);

  const [syncLoading, setSyncLoading] = useState(false);
  const [testLoading, setTestLoading] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Reply composer state
  const [replySubject, setReplySubject] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replySending, setReplySending] = useState(false);

  // Fetch initial auth setup status
  useEffect(() => {
    let active = true;
    fetch("/api/inbox/auth")
      .then((res) => res.json())
      .then((data: AuthStatusResponse) => {
        if (!active) return;
        setAuthStatus(data);
        setZohoStatus(data.zohoStatus);
      })
      .catch(() => {
        if (!active) return;
        setAuthStatus({
          configuredViaEnv: false,
          claimed: false,
          zohoStatus: {
            email: "sales@propsmoneyaustralia.com",
            smtpHost: "smtp.zoho.com",
            smtpPort: 465,
            imapHost: "imap.zoho.com",
            imapPort: 993,
            isConfigured: false,
          },
        });
      });
    return () => {
      active = false;
    };
  }, []);

  const loadMessages = useCallback(async (authToken: string) => {
    const res = await fetch("/api/inbox/messages", {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.status === 401) {
      setToken(null);
      return;
    }
    const data = (await res.json()) as {
      messages?: InboxMessage[];
      zohoStatus?: ZohoConfigStatus;
    };
    if (Array.isArray(data.messages)) {
      setMessages(data.messages);
      if (data.messages.length > 0) {
        const first = data.messages[0];
        setSelectedId((prev) => prev || first.id);
        setReplySubject((prev) =>
          prev ||
          (first.subject.startsWith("Re:") ? first.subject : `Re: ${first.subject}`)
        );
      }
    }
    if (data.zohoStatus) {
      setZohoStatus(data.zohoStatus);
    }
  }, []);

  // Connect real-time SSE via authenticated fetch ReadableStream
  useEffect(() => {
    if (!token) {
      return;
    }

    const abortController = new AbortController();
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

    const connectStream = async () => {
      try {
        await loadMessages(token);

        const response = await fetch("/api/inbox/stream", {
          headers: { Authorization: `Bearer ${token}` },
          signal: abortController.signal,
        });

        if (!response.ok || !response.body) {
          setStreamConnected(false);
          if (response.status === 401) {
            setToken(null);
            return;
          }
          reconnectTimer = setTimeout(connectStream, 4000);
          return;
        }

        setStreamConnected(true);
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const chunks = buffer.split("\n\n");
          buffer = chunks.pop() || "";

          for (const chunk of chunks) {
            const lines = chunk.split("\n");
            let eventType = "message";
            let dataStr = "";

            for (const line of lines) {
              if (line.startsWith("event:")) {
                eventType = line.slice(6).trim();
              } else if (line.startsWith("data:")) {
                dataStr += line.slice(5).trim();
              }
            }

            if (!dataStr) continue;
            try {
              const parsed = JSON.parse(dataStr);
              if (eventType === "new-message") {
                const incoming = parsed as InboxMessage;
                setMessages((prev) => {
                  if (prev.some((m) => m.id === incoming.id)) return prev;
                  return [incoming, ...prev];
                });
                setSelectedId((prev) => prev || incoming.id);
                setLiveBanner(
                  `New ${incoming.type === "checkout_order" ? "Order" : "Email"} received from ${incoming.fromName} (${incoming.fromEmail})`
                );
              } else if (eventType === "update-message") {
                const updated = parsed as InboxMessage;
                setMessages((prev) =>
                  prev.map((m) => (m.id === updated.id ? updated : m))
                );
              } else if (eventType === "delete-message") {
                const { id } = parsed as { id: string };
                setMessages((prev) => prev.filter((m) => m.id !== id));
              }
            } catch {
              // ignore malformed SSE frame
            }
          }
        }
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }

      setStreamConnected(false);
      if (!abortController.signal.aborted) {
        reconnectTimer = setTimeout(connectStream, 4000);
      }
    };

    connectStream();

    return () => {
      abortController.abort();
      if (reconnectTimer) clearTimeout(reconnectTimer);
    };
  }, [token, loadMessages]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authStatus || authLoading) return;
    setAuthError("");

    const isClaimMode = !authStatus.configuredViaEnv && !authStatus.claimed;
    if (isClaimMode) {
      if (passcode.length < 6) {
        setAuthError("Passcode must be at least 6 characters.");
        return;
      }
      if (passcode !== confirmPasscode) {
        setAuthError("Passcodes do not match.");
        return;
      }
    }

    setAuthLoading(true);
    try {
      const res = await fetch("/api/inbox/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: isClaimMode ? "claim" : "login",
          passcode,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        error?: string;
      };
      if (!res.ok || !data.token) {
        setAuthError(data.error || "Authentication failed.");
        setAuthLoading(false);
        return;
      }
      setPasscode("");
      setConfirmPasscode("");
      setToken(data.token);
      setAuthStatus((prev) => (prev ? { ...prev, claimed: true } : prev));
    } catch {
      setAuthError("Network error during authentication.");
    } finally {
      setAuthLoading(false);
    }
  };

  const selectedMessage = useMemo(
    () => messages.find((m) => m.id === selectedId) || null,
    [messages, selectedId]
  );

  const isStreamLive = Boolean(token) && streamConnected;

  const markStatus = async (id: string, status: InboxMessage["status"]) => {
    if (!token) return;
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    await fetch("/api/inbox/messages", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id, status }),
    });
  };

  const handleSelectMessage = (msg: InboxMessage) => {
    setSelectedId(msg.id);
    const cleanSubj = msg.subject.startsWith("Re:")
      ? msg.subject
      : `Re: ${msg.subject}`;
    setReplySubject(cleanSubj);
    setReplyText("");
    if (msg.status === "unread") {
      void markStatus(msg.id, "read");
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!token) return;
    await fetch("/api/inbox/messages", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id }),
    });
    setMessages((prev) => {
      const next = prev.filter((m) => m.id !== id);
      if (selectedId === id) {
        setSelectedId(next[0]?.id || null);
      }
      return next;
    });
  };

  const handleSyncZoho = async () => {
    if (!token || syncLoading) return;
    setSyncLoading(true);
    setActionFeedback(null);
    try {
      const res = await fetch("/api/inbox/sync", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as {
        ok?: boolean;
        imported?: number;
        fetched?: number;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setActionFeedback({
          type: "error",
          text: data.error || "Unable to sync Zoho Mail IMAP inbox.",
        });
      } else {
        await loadMessages(token);
        setActionFeedback({
          type: "success",
          text: `Synced Zoho IMAP inbox (${data.fetched || 0} checked, ${data.imported || 0} new imported).`,
        });
      }
    } catch {
      setActionFeedback({ type: "error", text: "Network error syncing Zoho IMAP." });
    } finally {
      setSyncLoading(false);
    }
  };

  const handleSendTest = async () => {
    if (!token || testLoading) return;
    setTestLoading(true);
    setActionFeedback(null);
    try {
      const res = await fetch("/api/inbox/reply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          isTest: true,
          subject: "Zoho Mail Connection Test — Prop Money Australia",
          text: `Live SMTP test initiated from the Prop Money Australia Sales Inbox at ${new Date().toLocaleString()}.`,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        delivery?: { sent: boolean; error?: string };
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setActionFeedback({ type: "error", text: data.error || "Failed to send test." });
      } else if (data.delivery?.sent) {
        setActionFeedback({
          type: "success",
          text: `Test email sent via Zoho SMTP to ${zohoStatus?.email || "sales@propsmoneyaustralia.com"}!`,
        });
      } else {
        setActionFeedback({
          type: "error",
          text:
            data.delivery?.error ||
            "Logged in-app, but ZOHO_APP_PASSWORD is missing in environment secrets.",
        });
      }
    } catch {
      setActionFeedback({ type: "error", text: "Network error sending test email." });
    } finally {
      setTestLoading(false);
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedMessage || replySending) return;
    setReplySending(true);
    setActionFeedback(null);

    try {
      const res = await fetch("/api/inbox/reply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          to: selectedMessage.fromEmail,
          subject: replySubject,
          text: replyText,
          replyToMessageId: selectedMessage.id,
          referenceId: selectedMessage.referenceId,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        delivery?: { sent: boolean; error?: string };
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setActionFeedback({
          type: "error",
          text: data.error || "Failed to send reply.",
        });
      } else {
        setReplyText("");
        setActionFeedback({
          type: data.delivery?.sent ? "success" : "error",
          text: data.delivery?.sent
            ? `Reply sent via Zoho Mail (${zohoStatus?.email}) to ${selectedMessage.fromEmail}.`
            : `Reply saved in app, but Zoho SMTP did not dispatch: ${data.delivery?.error}`,
        });
      }
    } catch {
      setActionFeedback({ type: "error", text: "Network error sending reply." });
    } finally {
      setReplySending(false);
    }
  };

  const filteredMessages = useMemo(() => {
    return messages.filter((m) => {
      if (activeTab === "unread") return m.status === "unread";
      if (activeTab === "checkout_order") return m.type === "checkout_order";
      if (activeTab === "contact_inquiry") return m.type === "contact_inquiry";
      if (activeTab === "zoho_other") {
        return m.type === "zoho_imap" || m.type === "outbound_reply";
      }
      return true;
    });
  }, [messages, activeTab]);

  const unreadCount = useMemo(
    () => messages.filter((m) => m.status === "unread").length,
    [messages]
  );

  // Loading auth state
  if (!authStatus) {
    return (
      <div className="max-w-md mx-auto py-16 text-center text-slate-400 flex flex-col items-center gap-3">
        <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
        <span className="text-sm">Initializing Zoho Sales Inbox...</span>
      </div>
    );
  }

  // First-Run Setup or Sign-In Screen
  if (!token) {
    const isClaimMode = !authStatus.configuredViaEnv && !authStatus.claimed;
    return (
      <div className="max-w-md mx-auto rounded-2xl border border-slate-800 bg-slate-900/80 p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-950 border border-emerald-700/60 flex items-center justify-center text-emerald-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {isClaimMode ? "Claim Sales Inbox Access" : "Unlock Live Sales Inbox"}
            </h2>
            <p className="text-xs text-slate-400">
              {zohoStatus?.email || "sales@propsmoneyaustralia.com"}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          {isClaimMode
            ? "Create an admin passcode to protect your live form submissions and Zoho Mail inbox. This locks access exclusively to you."
            : "Enter your Sales Inbox passcode to view live customer orders, quote inquiries, and Zoho Mail messages in real time."}
        </p>

        {authError && (
          <div className="p-3 rounded-xl border border-rose-900/60 bg-rose-950/40 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleAuthSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              {isClaimMode ? "Create Passcode (min 6 characters)" : "Admin Passcode"}
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {isClaimMode && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Confirm Passcode
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={confirmPasscode}
                onChange={(e) => setConfirmPasscode(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={authLoading}
            className="w-full py-3 px-4 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {authLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
            <span>{isClaimMode ? "Claim & Open Live Inbox" : "Unlock Sales Inbox"}</span>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Top Status & Controls Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950 border border-emerald-800/80 text-emerald-400 text-xs font-semibold">
              <Mail className="w-3.5 h-3.5" />
              {zohoStatus?.email || "sales@propsmoneyaustralia.com"}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${
                isStreamLive
                  ? "bg-emerald-950/60 border-emerald-800 text-emerald-300"
                  : "bg-slate-950 border-slate-800 text-slate-400"
              }`}
            >
              {isStreamLive ? (
                <Wifi className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <WifiOff className="w-3.5 h-3.5 text-slate-500" />
              )}
              {isStreamLive ? "Live Instant Stream Active" : "Reconnecting Stream..."}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${
                zohoStatus?.isConfigured
                  ? "bg-emerald-950/60 border-emerald-800 text-emerald-300"
                  : "bg-amber-950/50 border-amber-800/70 text-amber-300"
              }`}
            >
              <Server className="w-3.5 h-3.5" />
              {zohoStatus?.isConfigured
                ? `Zoho SMTP Ready (${zohoStatus.smtpHost})`
                : "In-App Instant Mode (Add ZOHO_APP_PASSWORD for SMTP/IMAP)"}
            </span>
          </div>

          {!zohoStatus?.isConfigured && (
            <p className="text-[11px] text-slate-400 pt-1">
              All Contact &amp; Checkout forms appear here instantly. To also forward &amp; sync directly with Zoho Mail, add{" "}
              <code className="text-amber-300">ZOHO_APP_PASSWORD</code> (and optionally{" "}
              <code className="text-amber-300">ZOHO_SMTP_HOST=smtp.zoho.com.au</code>) in Settings → Secrets.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSyncZoho}
            disabled={syncLoading}
            className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncLoading ? "animate-spin" : ""}`} />
            <span>Sync Zoho IMAP</span>
          </button>

          <button
            type="button"
            onClick={handleSendTest}
            disabled={testLoading}
            className="px-3.5 py-2 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            {testLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            <span>Test Zoho Send</span>
          </button>

          <button
            type="button"
            onClick={() => setToken(null)}
            className="px-3 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors"
            title="Lock Sales Inbox"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* Live Incoming Toast Banner */}
      {liveBanner && (
        <div className="p-3.5 rounded-xl border border-emerald-500/60 bg-emerald-950/60 text-xs text-emerald-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{liveBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setLiveBanner(null)}
            className="text-emerald-300 hover:text-white text-[11px] font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Action Feedback */}
      {actionFeedback && (
        <div
          className={`p-3.5 rounded-xl border text-xs flex items-center justify-between gap-3 ${
            actionFeedback.type === "success"
              ? "border-emerald-800 bg-emerald-950/50 text-emerald-300"
              : "border-rose-800 bg-rose-950/50 text-rose-300"
          }`}
        >
          <span>{actionFeedback.text}</span>
          <button
            type="button"
            onClick={() => setActionFeedback(null)}
            className="text-[11px] font-bold opacity-80 hover:opacity-100"
          >
            Close
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "all", label: `All (${messages.length})` },
            { id: "unread", label: `Unread (${unreadCount})` },
            { id: "checkout_order", label: "Orders" },
            { id: "contact_inquiry", label: "Quote Inquiries" },
            { id: "zoho_other", label: "Zoho Mail & Replies" },
          ] as { id: FilterTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              activeTab === tab.id
                ? "bg-emerald-600 border-emerald-500 text-white"
                : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Inbox Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[540px]">
        {/* Left List */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between text-xs font-bold text-slate-300">
            <span className="flex items-center gap-2">
              <Inbox className="w-4 h-4 text-emerald-400" />
              Incoming Messages
            </span>
            <span className="text-[11px] text-slate-400 font-normal">
              {filteredMessages.length} shown
            </span>
          </div>

          <div className="divide-y divide-slate-800/80 overflow-y-auto max-h-[640px] flex-1">
            {filteredMessages.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400 space-y-2">
                <MailOpen className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="font-semibold text-slate-300">No messages yet</p>
                <p>
                  Submit the Contact Quote form or Checkout form on the website and it will appear here instantaneously.
                </p>
              </div>
            ) : (
              filteredMessages.map((msg) => {
                const isSelected = selectedMessage?.id === msg.id;
                const isUnread = msg.status === "unread";
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => handleSelectMessage(msg)}
                    className={`w-full text-left p-4 transition-colors space-y-1.5 ${
                      isSelected
                        ? "bg-slate-800/90 border-l-2 border-l-emerald-400"
                        : "hover:bg-slate-900/90"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {isUnread && (
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        )}
                        <span className="text-xs font-bold text-white truncate">
                          {msg.fromName}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {new Date(msg.createdAt).toLocaleString("en-AU", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-emerald-300 truncate">
                      {msg.subject}
                    </div>

                    <p className="text-[11px] text-slate-400 line-clamp-2">
                      {msg.preview}
                    </p>

                    <div className="flex items-center gap-2 pt-1">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-medium text-slate-300">
                        {msg.type === "checkout_order" ? (
                          <ShoppingBag className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <MessageSquare className="w-3 h-3 text-sky-400" />
                        )}
                        {msg.type === "checkout_order"
                          ? "Order"
                          : msg.type === "contact_inquiry"
                            ? "Quote"
                            : msg.type === "outbound_reply"
                              ? "Sent"
                              : "Zoho IMAP"}
                      </span>

                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                          msg.zohoDelivery.sent
                            ? "bg-emerald-950/70 border-emerald-800 text-emerald-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        {msg.zohoDelivery.mode === "zoho_smtp"
                          ? "Zoho SMTP Sent"
                          : msg.zohoDelivery.mode === "zoho_imap"
                            ? "Zoho IMAP"
                            : "In-App Instant"}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Reading Pane & Reply Composer */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 flex flex-col justify-between">
          {!selectedMessage ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-2 py-16">
              <Mail className="w-10 h-10 text-slate-600" />
              <p className="text-sm font-semibold text-slate-300">
                Select an email to inspect details
              </p>
              <p className="text-xs max-w-sm">
                Incoming Contact Inquiries, Checkout Orders, and Zoho Mail messages appear here instantaneously.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Header */}
              <div className="border-b border-slate-800 pb-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                      Ref: {selectedMessage.referenceId}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-0.5">
                      {selectedMessage.subject}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        markStatus(
                          selectedMessage.id,
                          selectedMessage.status === "unread" ? "read" : "unread"
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200 transition-colors"
                    >
                      {selectedMessage.status === "unread"
                        ? "Mark Read"
                        : "Mark Unread"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(selectedMessage.id)}
                      className="p-1.5 rounded-lg bg-slate-950 hover:bg-rose-950 border border-slate-800 hover:border-rose-800 text-slate-400 hover:text-rose-300 transition-colors"
                      title="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <div>
                    <span className="text-slate-200 font-semibold">
                      {selectedMessage.fromName}
                    </span>{" "}
                    &lt;{selectedMessage.fromEmail}&gt; →{" "}
                    <span className="text-emerald-400">{selectedMessage.toEmail}</span>
                  </div>
                  <span>
                    {new Date(selectedMessage.createdAt).toLocaleString("en-AU")}
                  </span>
                </div>
              </div>

              {/* Structured Metadata Grid */}
              {selectedMessage.metadata &&
                Object.keys(selectedMessage.metadata).length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {Object.entries(selectedMessage.metadata).map(([key, val]) => (
                      <div
                        key={key}
                        className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800"
                      >
                        <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                          {key}
                        </span>
                        <span className="text-xs font-semibold text-white break-words">
                          {String(val)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

              {/* Safe Plain-Text Body */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed max-h-[260px] overflow-y-auto">
                <pre className="whitespace-pre-wrap font-sans">{selectedMessage.bodyText}</pre>
              </div>

              {/* Zoho Reply Composer (only for inbound emails with sender address) */}
              {selectedMessage.direction === "inbound" && selectedMessage.fromEmail && (
                <form
                  onSubmit={handleSendReply}
                  className="pt-4 border-t border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Send className="w-3.5 h-3.5 text-emerald-400" />
                      Reply via Zoho ({zohoStatus?.email || "sales@propsmoneyaustralia.com"})
                    </span>
                    <span className="text-[11px] text-slate-400">
                      To: {selectedMessage.fromEmail}
                    </span>
                  </div>

                  <input
                    type="text"
                    required
                    value={replySubject}
                    onChange={(e) => setReplySubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    placeholder="Subject"
                  />

                  <textarea
                    rows={3}
                    required
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder={`Write your reply to ${selectedMessage.fromName} (e.g. PayID / BSB transfer instructions for ${selectedMessage.referenceId})...`}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />

                  <button
                    type="submit"
                    disabled={replySending}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 transition-colors disabled:opacity-60"
                  >
                    {replySending ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    <span>Send Reply via Zoho Mail</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
