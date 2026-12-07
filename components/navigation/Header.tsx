import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import MobileNav from "@/components/navigation/MobileNav";
import { ShieldCheck, MessageCircle, Zap } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 transition-all">
      {/* Top Utility Authority Bar */}
      <div className="bg-slate-900 border-b border-slate-800/60 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-slate-300">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Film &amp; TV Production Grade
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:inline text-slate-400">
              Statutory Non-Negotiable Film Markings
            </span>
            <span className="hidden lg:inline text-slate-600">|</span>
            <Link
              href="/payment-methods"
              className="hidden lg:inline-flex items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors"
            >
              PayID • Bank • Crypto • Gift Cards
            </Link>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium ml-auto">
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
              <span>WhatsApp: {siteConfig.contact.whatsapp}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1 text-emerald-400/90">
              <Zap className="w-3 h-3 text-emerald-400" />
              Same-Day Dispatch
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-lg p-1"
          title="Prop Money Australia - Return to Homepage"
        >
          {/* Custom Currency Emblem */}
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-950 border border-emerald-500/50 flex items-center justify-center shadow-md shadow-emerald-950/50 group-hover:border-emerald-400 transition-colors">
            <span className="text-white font-extrabold text-sm tracking-tight">A$</span>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
              Prop Money <span className="text-emerald-400">Australia</span>
            </span>
            <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">
              Production Grade Currency
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center space-x-1 text-sm font-medium"
        >
          {siteConfig.mainNav
            .filter((item) => !item.isCta)
            .map((item) => (
              <Link
                key={`${item.title}-${item.href}`}
                href={item.href}
                className="px-3.5 py-2 text-slate-300 hover:text-white hover:bg-slate-900 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {item.title}
              </Link>
            ))}
        </nav>

        {/* Action / CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 rounded-lg shadow-sm shadow-emerald-900/30 transition-all transform hover:-translate-y-0.5"
          >
            <span>Express Quote</span>
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <MobileNav />
      </div>
    </header>
  );
}
