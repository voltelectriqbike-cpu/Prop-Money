import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { AlertCircle, ArrowRight, Home, MessageCircle, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 sm:px-6 bg-slate-950">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 text-emerald-400" />
          <span>Error 404 • Page Not Found</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Production Reel Missing
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
            The Australian prop money page or production resource you requested does not exist or has been relocated to another hub.
          </p>
        </div>

        {/* Preserve Crawl Equity: Helpful Top Internal Links */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            Recommended Production Currency Hubs:
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <Link
              href="/"
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-white font-medium hover:text-emerald-400 transition-colors flex items-center justify-between group"
            >
              <span>Homepage Overview</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
            </Link>

            <Link
              href="/polymer-prop-money-australia"
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-white font-medium hover:text-emerald-400 transition-colors flex items-center justify-between group"
            >
              <span>Polymer Replicas ($5–$100)</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
            </Link>

            <Link
              href="/film-tv-prop-cash"
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-white font-medium hover:text-emerald-400 transition-colors flex items-center justify-between group"
            >
              <span>Film & TV Production Stacks</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
            </Link>

            <Link
              href="/film-prop-legal-guide"
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-white font-medium hover:text-emerald-400 transition-colors flex items-center justify-between group"
            >
              <span>Film &amp; Prop Legal Guide</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
            </Link>

            <Link
              href="/training-bank-teller-cash"
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-white font-medium hover:text-emerald-400 transition-colors flex items-center justify-between group"
            >
              <span>Bank Teller Training Cash</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
            </Link>

            <Link
              href="/contact"
              className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 font-semibold hover:bg-emerald-900/60 transition-colors flex items-center justify-between group"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-slate-400">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp Art Dept: {siteConfig.contact.whatsapp}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
