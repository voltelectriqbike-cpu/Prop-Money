import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { ShieldCheck, Mail, MapPin, Truck, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm">
      {/* Upper Legal & Trust Banner */}
      <div className="border-b border-slate-900 bg-slate-900/40 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-300">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">Statutory Film Markings</p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                All notes feature prominent non-negotiable film markings and scale modifications for film and stage use under Section 22 of the Crimes (Currency) Act 1981.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">Priority Nationwide Dispatch</p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Same-day express couriers serving Sydney (Disney/Fox), Melbourne (Docklands), Brisbane, Gold Coast, and regional film lots.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">WhatsApp Live Chat Support</p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Direct WhatsApp live chat support for urgent art department orders, custom weathering, and institutional purchase orders.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-950 border border-emerald-500/50 flex items-center justify-center">
                <span className="text-white font-extrabold text-xs">A$</span>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Prop Money <span className="text-emerald-400">Australia</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Australia&apos;s verified supplier of camera-ready Australian prop money, synthetic polymer replica notes ($5-$100), and film production cash bundles. Trusted by over 500 Australian screen and stage productions.
            </p>

            <div className="space-y-2 text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{siteConfig.contact.address.streetAddress}, {siteConfig.contact.address.addressLocality} {siteConfig.contact.address.addressRegion} {siteConfig.contact.address.postalCode}, Australia</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400"
                >
                  WhatsApp: {siteConfig.contact.whatsapp}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-emerald-400">
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Col 1: Production Stacks */}
          <div>
            <h2 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Production Stacks
            </h2>
            <ul className="space-y-2 text-xs">
              {siteConfig.footerNav.products.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className="text-slate-400 hover:text-emerald-400 transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Legal & Guides */}
          <div>
            <h2 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Production Legal Guide
            </h2>
            <ul className="space-y-2 text-xs">
              {siteConfig.footerNav.compliance.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className="text-slate-400 hover:text-emerald-400 transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links & Support */}
          <div>
            <h2 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Dispatch &amp; Quotes
            </h2>
            <ul className="space-y-2 text-xs">
              {siteConfig.footerNav.support.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className="text-slate-400 hover:text-emerald-400 transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-emerald-400 font-semibold hover:underline">
                  Request Express Quote →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Methods Accepted */}
        <div className="mt-10 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-slate-400">
            <span className="font-semibold text-white">Accepted Payments:</span>
            <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/80 font-mono font-semibold">PayID</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 font-mono font-semibold">Bank Transfer (EFT)</span>
            <span className="px-2 py-0.5 rounded bg-amber-950/80 text-amber-400 border border-amber-800/80 font-mono font-semibold">Crypto (BTC/USDT/ETH)</span>
            <span className="px-2 py-0.5 rounded bg-purple-950/80 text-purple-400 border border-purple-800/80 font-mono font-semibold">Gift Cards</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/payment-methods" className="text-emerald-400 font-semibold hover:underline">
              Payment Guide &amp; Details →
            </Link>
            <Link href="/checkout" className="text-slate-400 hover:text-white font-medium">
              Checkout
            </Link>
          </div>
        </div>

        {/* Bottom Legal Notice */}
        <div className="mt-8 pt-8 border-t border-slate-900 space-y-4 text-xs text-slate-500">
          <div className="p-4 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px] leading-relaxed text-slate-400">
            <span className="font-semibold text-amber-400 block mb-1">
              STATUTORY WARNING &amp; LEGAL DISCLAIMER (CRIMES ACT 1981):
            </span>
            All currency replicas, film stacks, and polymer notes manufactured and supplied by Prop Money Australia are created exclusively for motion pictures, television, theater, artistic photography, and institutional training. These notes do NOT possess legal tender status and carry permanent, overt non-negotiable markings. Tendering, spending, or attempting to pass off prop money as genuine currency is a federal criminal offense subject to severe penalties, including imprisonment under Australian Commonwealth law.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
            <p>© {new Date().getFullYear()} Prop Money Australia Pty Ltd. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/admin/inbox" className="text-emerald-400 hover:text-emerald-300 font-medium">
                Sales Inbox
              </Link>
              <Link href="/film-prop-legal-guide" className="hover:text-slate-400">
                Prop Marking Standards
              </Link>
              <Link href="/film-prop-legal-guide#terms" className="hover:text-slate-400">
                Supply Terms
              </Link>
              <Link href="/sitemap.xml" className="hover:text-slate-400">
                XML Sitemap
              </Link>
              <Link href="/llms.txt" className="hover:text-slate-400">
                AI llms.txt
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
