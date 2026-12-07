"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { submitQuoteInquiry, ContactState } from "@/app/actions/contact";
import { siteConfig } from "@/src/config/site";
import { Send, CheckCircle2, AlertCircle, Loader2, MessageCircle } from "lucide-react";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product") || "";
  const stackParam = searchParams.get("stack") || "";
  const qtyParam = searchParams.get("qty") || "";
  const priceParam = searchParams.get("price") || "";
  const sourceParam = searchParams.get("source") || searchParams.get("slug") || "";

  const inferredDenom = productParam.match(/\b(100|50|20|10|5)\b/)?.[1];
  const initialDenom = searchParams.get("denom") || inferredDenom || "100";
  const initialStacks = qtyParam || searchParams.get("stacks") || "5";
  const initialStyle = searchParams.get("style") || "hero";

  const initialMessage = productParam
    ? `Requesting quote/invoice for ${qtyParam || 1}x "${productParam.replace(/-/g, " ")}"${stackParam ? ` (${stackParam})` : ""}${priceParam ? ` — est. $${priceParam} AUD` : ""}. Please advise payment & express courier ETA.`
    : sourceParam
      ? `Inquiring from ${sourceParam.replace(/-/g, " ")} guide regarding ${initialStacks} stacks of $${initialDenom} (${initialStyle} finish). Please advise availability and express dispatch timing.`
      : `Inquiring about ${initialStacks} stacks of $${initialDenom} (${initialStyle} finish). Please advise availability and dispatch timing.`;

  const [state, formAction, isPending] = useActionState<ContactState | null, FormData>(
    submitQuoteInquiry,
    null
  );

  if (state?.success) {
    return (
      <div className="rounded-2xl border border-emerald-500/60 bg-emerald-950/40 p-8 text-center space-y-4 animate-fadeIn">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto text-emerald-400">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-white">Inquiry Confirmed</h3>
        <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
          {state.message}
        </p>
        <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 inline-block font-mono text-xs text-emerald-400">
          Quote Reference: <span className="font-bold">{state.referenceId}</span>
        </div>
        <p className="text-xs text-slate-400">
          Direct inquiries can also be sent to{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-400 font-semibold hover:underline">
            {siteConfig.contact.email}
          </a>{" "}
          or message us on WhatsApp at{" "}
          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 font-semibold hover:underline"
          >
            {siteConfig.contact.whatsapp}
          </a>.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state?.message && !state.success && (
        <div className="p-4 rounded-xl border border-rose-900/60 bg-rose-950/40 text-xs text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{state.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Full Name / Prop Master *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="e.g. Sarah Jenkins"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {state?.errors?.name && (
            <p className="text-[11px] text-rose-400 mt-1">{state.errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Production Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="sarah@filmcompany.com.au"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {state?.errors?.email && (
            <p className="text-[11px] text-rose-400 mt-1">{state.errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Australian Mobile / Studio Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="0412 345 678"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {state?.errors?.phone && (
            <p className="text-[11px] text-rose-400 mt-1">{state.errors.phone}</p>
          )}
        </div>

        {/* Delivery City */}
        <div>
          <label htmlFor="deliveryCity" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Studio / Delivery City *
          </label>
          <select
            id="deliveryCity"
            name="deliveryCity"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            defaultValue="Sydney"
          >
            <option value="Sydney">Sydney, NSW (Same-Day Courier Available)</option>
            <option value="Melbourne">Melbourne, VIC (Overnight Priority)</option>
            <option value="Brisbane">Brisbane / Gold Coast, QLD</option>
            <option value="Perth">Perth, WA</option>
            <option value="Adelaide">Adelaide, SA</option>
            <option value="Regional">Other Regional Location</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Production Type */}
        <div>
          <label htmlFor="productionType" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Production Type
          </label>
          <select
            id="productionType"
            name="productionType"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            defaultValue="Film / TV Drama"
          >
            <option value="Film / TV Drama">Feature Film / TV Drama</option>
            <option value="Commercial / Ad">Commercial / TVC</option>
            <option value="Music Video">Music Video</option>
            <option value="Theater / Stage">Theater / Stage Play</option>
            <option value="Bank Training">Bank / Retail Staff Training</option>
            <option value="Photography">Editorial Photography</option>
          </select>
        </div>

        {/* Denomination Requested */}
        <div>
          <label htmlFor="denomination" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Primary Denomination
          </label>
          <select
            id="denomination"
            name="denomination"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            defaultValue={initialDenom}
          >
            <option value="100">$100 Polymer Notes (Green)</option>
            <option value="50">$50 Polymer Notes (Gold)</option>
            <option value="20">$20 Polymer Notes (Red)</option>
            <option value="10">$10 Polymer Notes (Blue)</option>
            <option value="5">$5 Polymer Notes (Purple)</option>
            <option value="mixed">Mixed Till & Safe Pack</option>
          </select>
        </div>

        {/* Shoot Date */}
        <div>
          <label htmlFor="shootDate" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Shoot / In-Hand Date
          </label>
          <input
            id="shootDate"
            name="shootDate"
            type="date"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
          Scene Description & Stack Volume Requirements *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          defaultValue={initialMessage}
          placeholder="e.g. Need 10 strapped stacks of $100 notes and 5 stacks of $50 notes for a bank heist scene filming in Sydney next Tuesday..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        {state?.errors?.message && (
          <p className="text-[11px] text-rose-400 mt-1">{state.errors.message}</p>
        )}
      </div>

      {/* Compliance Acknowledgement */}
      <div className="flex items-start gap-2.5 text-[11px] text-slate-400 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
        <input
          type="checkbox"
          id="compliance"
          required
          defaultChecked
          className="mt-0.5 accent-emerald-500 rounded"
        />
        <label htmlFor="compliance" className="cursor-pointer">
          I confirm these prop notes are ordered solely for filming, television, artistic performance, or institutional training in accordance with applicable Australian film prop laws.
        </label>
      </div>

      {/* Submit & WhatsApp Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="flex-1 py-3.5 px-6 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 shadow-lg shadow-emerald-950/50 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting Production Request...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Production Quote Inquiry</span>
            </>
          )}
        </button>

        <a
          href={siteConfig.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3.5 px-5 rounded-xl font-semibold text-emerald-300 bg-slate-900 hover:bg-slate-800 border border-emerald-700/60 transition-colors flex items-center justify-center gap-2 text-sm whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span>WhatsApp Live Chat</span>
        </a>
      </div>
    </form>
  );
}
