"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, X, Send, ExternalLink } from "lucide-react";
import { siteConfig } from "@/src/config/site";

const QUICK_TOPICS = [
  {
    label: "Order & Pricing",
    message: "Hi Prop Money Australia, I'd like pricing and availability for an order.",
  },
  {
    label: "Same-Day Courier",
    message: "Hi, I need urgent same-day studio courier dispatch in Australia.",
  },
  {
    label: "Film / Music Video",
    message: "Hi, I'm looking for Australian prop money stacks for a shoot.",
  },
  {
    label: "Payment Help",
    message: "Hi, I need assistance with payment details for my order.",
  },
];

export default function WhatsAppLiveChat() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0].label);
  const [message, setMessage] = useState(QUICK_TOPICS[0].message);

  // Hide floating chat on admin inbox routes
  if (pathname?.startsWith("/admin") || pathname === "/inbox") {
    return null;
  }

  const trimmed = message.trim() || QUICK_TOPICS[0].message;
  const composedText = `${trimmed}${pathname && pathname !== "/" ? ` (Page: ${pathname})` : ""}`;
  const whatsappHref = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(composedText)}`;

  const handleSelectTopic = (topic: (typeof QUICK_TOPICS)[number]) => {
    setSelectedTopic(topic.label);
    setMessage(topic.message);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="WhatsApp Live Chat Support"
            className="w-[calc(100vw-2rem)] sm:w-96 rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl shadow-black/70 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 px-4 py-3.5 border-b border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-950/50">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white leading-tight">
                    WhatsApp Live Support
                  </h3>
                  <p className="text-[11px] text-emerald-400 font-mono">
                    {siteConfig.contact.whatsapp}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close WhatsApp Live Chat"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3.5 bg-slate-950">
              {/* Welcome Bubble */}
              <div className="rounded-xl rounded-tl-sm bg-slate-900 border border-slate-800 p-3 text-xs text-slate-200 leading-relaxed">
                Welcome to <strong className="text-white">Prop Money Australia</strong>. Choose a topic or type your message below to chat directly with our dispatch team on WhatsApp.
              </div>

              {/* Quick Topic Selectors */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                  Quick Topic
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {QUICK_TOPICS.map((topic) => {
                    const active = selectedTopic === topic.label;
                    return (
                      <button
                        key={topic.label}
                        type="button"
                        onClick={() => handleSelectTopic(topic)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-left border transition-colors ${
                          active
                            ? "bg-emerald-950/80 border-emerald-600 text-emerald-300"
                            : "bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white"
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="whatsapp-livechat-message"
                  className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block"
                >
                  Your Message
                </label>
                <textarea
                  id="whatsapp-livechat-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your question, denominations needed, or city..."
                  className="w-full rounded-xl bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:outline-none px-3 py-2 text-xs text-white placeholder:text-slate-500 resize-none"
                />
              </div>

              {/* Direct WhatsApp Action Link */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-semibold shadow-lg shadow-emerald-950/50 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Start WhatsApp Chat</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>

              <p className="text-[10px] text-center text-slate-500">
                {siteConfig.contact.supportHours} · {siteConfig.contact.address.addressLocality}, {siteConfig.contact.address.addressRegion}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Open WhatsApp Live Chat Support"
        className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-sm font-semibold shadow-xl shadow-emerald-950/60 border border-emerald-400/40 transition-all transform hover:-translate-y-0.5"
      >
        {isOpen ? (
          <>
            <X className="w-5 h-5" />
            <span>Close Chat</span>
          </>
        ) : (
          <>
            <MessageCircle className="w-5 h-5" />
            <span>Live Chat</span>
          </>
        )}
      </button>
    </div>
  );
}
