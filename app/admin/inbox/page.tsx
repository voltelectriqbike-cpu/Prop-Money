import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import InboxClient from "@/components/inbox/InboxClient";

export const metadata: Metadata = {
  title: "Live Zoho Sales Inbox",
  description: "Real-time form submissions and Zoho Mail inbox for sales@propsmoneyaustralia.com.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminInboxPage() {
  return (
    <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Storefront</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Mail className="w-6 h-6 text-emerald-400" />
            <span>Live Zoho Sales Inbox</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Instant real-time alerts &amp; Zoho Mail synchronization for{" "}
            <strong className="text-slate-200">sales@propsmoneyaustralia.com</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <Link
            href="/contact"
            className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-medium"
          >
            Open Quote Form
          </Link>
          <Link
            href="/checkout"
            className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-medium"
          >
            Open Checkout Form
          </Link>
        </div>
      </div>

      <InboxClient />
    </section>
  );
}
