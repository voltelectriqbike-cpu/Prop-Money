"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShieldCheck, ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/src/config/site";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const closeNav = () => setIsOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-slate-300 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
        aria-expanded={isOpen}
        aria-label="Toggle navigation menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed inset-0 top-[73px] z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 p-6 overflow-y-auto flex flex-col justify-between animate-fadeIn">
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 rounded-md">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Cinema Grade Film Currency
            </div>

            <nav className="flex flex-col space-y-1">
              {siteConfig.mainNav.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={`${item.title}-${item.href}`}
                    href={item.href}
                    onClick={closeNav}
                    className={`px-4 py-3 rounded-lg text-base font-medium transition-colors flex items-center justify-between ${
                      item.isCta
                        ? "bg-emerald-600 hover:bg-emerald-500 text-white font-semibold shadow-lg shadow-emerald-950/40"
                        : isActive
                        ? "bg-slate-800 text-emerald-400"
                        : "text-slate-200 hover:bg-slate-900 hover:text-white"
                    }`}
                  >
                    <span>{item.title}</span>
                    <ArrowRight className="w-4 h-4 opacity-70" />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-800/80 text-sm text-slate-400 space-y-3">
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-slate-300 hover:text-emerald-400 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp: {siteConfig.contact.whatsapp}</span>
            </a>
            <p className="text-xs text-slate-500">
              Same-day courier to Sydney, Melbourne & Brisbane film lots. Strictly for movie, artistic & training use.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
