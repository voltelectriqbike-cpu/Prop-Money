import { Suspense } from "react";
import { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { ShieldCheck, Lock, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Secure Order Checkout",
  description:
    "Secure checkout for prop money Australia wide. Pay via instant PayID, Commonwealth bank transfer, crypto (BTC/USDT), or gift cards.",
  alternates: {
    canonical: `${siteConfig.url}/checkout`,
  },
  openGraph: {
    title: "Secure Checkout | Prop Money Australia",
    description:
      "Instant PayID, Commonwealth bank transfer, crypto, and gift card checkout for movie money.",
    url: `${siteConfig.url}/checkout`,
    siteName: siteConfig.brandName,
    type: "website",
  },
  robots: {
    index: false, // Checkout page should typically not be indexed to prevent search engine carts
    follow: true,
  },
};

export default function CheckoutPage() {
  const breadcrumbs = [
    { label: "Shop", href: "/shop" },
    { label: "Checkout", href: "/checkout" },
  ];
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />

      <div className="min-h-screen bg-slate-950 pb-20">
        {/* Header Section */}
        <section className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800 py-8 lg:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Breadcrumbs items={breadcrumbs} />

            <div className="mt-3 max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/80 text-emerald-400 font-semibold">
                  <Lock className="w-3.5 h-3.5" />
                  256-Bit SSL Encrypted Checkout
                </span>

                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                  Instant PayID, Bank Transfer, Crypto & Gift Cards
                </span>
              </div>

              {/* Strict single H1 */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Secure Production Order Checkout
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                Review your selected prop stack, input your delivery address, and complete payment using your choice of PayID, Bank Transfer (EFT), Cryptocurrency, or Gift Cards.
              </p>
            </div>
          </div>
        </section>

        {/* Checkout Form Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
          <Suspense
            fallback={
              <div className="p-12 text-center text-slate-400 text-sm">
                Loading checkout and payment gateways...
              </div>
            }
          >
            <CheckoutForm />
          </Suspense>
        </section>
      </div>
    </>
  );
}
