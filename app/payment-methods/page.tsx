import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { paymentMethods } from "@/lib/payments";
import JsonLd from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getFaqSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
  Zap,
  Building2,
  Coins,
  Gift,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Clock,
  HelpCircle,
  Lock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Payment Methods — PayID & EFT",
  description:
    "Secure payment options for prop money Australia wide: instant PayID, direct bank transfer (EFT), cryptocurrency (BTC/USDT), and gift cards.",
  alternates: {
    canonical: `${siteConfig.url}/payment-methods`,
  },
  openGraph: {
    title: "Payment Methods | PayID, Bank Transfer, Crypto & Cards",
    description:
      "Secure payment options for Australian prop money: instant PayID, direct bank transfer (EFT), cryptocurrency (BTC/USDT), and major gift cards.",
    url: `${siteConfig.url}/payment-methods`,
    siteName: siteConfig.brandName,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Prop Money Australia Payment Methods",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Payment Methods | Prop Money Australia",
    description:
      "Fast, private payment methods: PayID, Bank Transfer, Crypto, and Gift Cards.",
    images: [siteConfig.ogImage],
  },
};

const paymentFaqs = [
  {
    question: "How fast is PayID payment verified?",
    answer:
      "PayID transfers through the Australian New Payments Platform (NPP / Osko) clear instantly in under 60 seconds, 24/7, including weekends and public holidays. Once received, your prop order is queued for immediate packing.",
  },
  {
    question: "Can film production art departments pay via direct bank transfer / invoice?",
    answer:
      "Yes. We accept electronic funds transfers (EFT) directly to our Commonwealth Bank of Australia business account. Formal tax invoices and purchase orders (PO) are provided.",
  },
  {
    question: "Which cryptocurrencies do you accept?",
    answer:
      "We accept Tether (USDT on Tron TRC-20 and Ethereum ERC-20), Bitcoin (BTC), and Ethereum (ETH). Cryptocurrency orders receive zero processing fees and automated blockchain confirmation.",
  },
  {
    question: "How do gift card payments work?",
    answer:
      "You can purchase physical or digital gift cards (Apple Gift Cards, Steam, Google Play, or Vanilla Visa Prepaid) from retail outlets like Woolworths, Coles, or JB Hi-Fi. Enter the card code and upload the activation receipt on checkout for 10-15 minute clearance.",
  },
];

export default function PaymentMethodsPage() {
  const breadcrumbs = [{ label: "Payment Methods", href: "/payment-methods" }];
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);
  const faqSchema = getFaqSchema(paymentFaqs);

  const iconsMap: Record<string, typeof Zap> = {
    payid: Zap,
    bank_transfer: Building2,
    crypto: Coins,
    gift_card: Gift,
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, faqSchema]} />

      <div className="min-h-screen bg-slate-950 pb-20">
        {/* Header Section */}
        <section className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800 py-10 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Breadcrumbs items={breadcrumbs} />

            <div className="mt-4 max-w-4xl space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/80 text-emerald-400 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  100% Encrypted & Verified Checkouts
                </span>

                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  Instant Clearance & Dispatch
                </span>

                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  Discreet & Private Handling
                </span>
              </div>

              {/* Strict single H1 */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Accepted Payment Methods
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                We offer four safe, discreet, and flexible payment methods for film crews, corporate academies, and individual creators across Australia: PayID, Bank Transfer (EFT), Cryptocurrency, and Gift Cards.
              </p>
            </div>
          </div>
        </section>

        {/* 4 Payment Methods Cards Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-8">
          <div className="rounded-xl border border-emerald-800/60 bg-emerald-950/30 p-4 sm:p-5 flex items-start sm:items-center gap-3.5 text-xs text-slate-300">
            <div className="p-2 rounded-lg bg-emerald-900/60 text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <strong className="text-white block sm:inline font-semibold">Payment Details Delivery Notice:</strong>{" "}
              <span>
                To ensure secure and discreet transactions, verified payment details for all methods (PayID, BSB &amp; Account Number, Crypto Wallet Address, or Gift Card verification) are provided directly via email immediately upon placing your order.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {paymentMethods.map((method) => {
              const Icon = iconsMap[method.id] || Zap;
              return (
                <article
                  key={method.id}
                  id={method.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 flex flex-col justify-between hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-950/20 transition-all space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-emerald-950/80 border border-emerald-800/80 text-emerald-400 flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-white tracking-tight">
                            {method.name}
                          </h2>
                          <span className="text-xs text-emerald-400 font-semibold">
                            {method.badge}
                          </span>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[11px] font-mono font-bold">
                        {method.fee}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {method.description}
                    </p>

                    {/* Technical details table */}
                    <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2 text-xs">
                      {Object.entries(method.details).map(([key, val]) => (
                        <div key={key} className="flex justify-between items-center py-1 border-b border-slate-800/50 last:border-0">
                          <span className="text-slate-400 font-medium">{key}:</span>
                          <span className="text-white font-mono font-bold select-all">{val}</span>
                        </div>
                      ))}
                    </div>

                    {/* Step-by-step instructions */}
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        How to Pay via {method.name}:
                      </h3>
                      <ol className="space-y-1.5 text-xs text-slate-400 list-decimal list-inside leading-relaxed">
                        {method.instructions.map((inst, i) => (
                          <li key={i} className="pl-1">
                            <span className="text-slate-300">{inst}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-emerald-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{method.speed}</span>
                    </div>

                    <Link
                      href="/checkout"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md transition-colors"
                    >
                      <span>Pay with {method.name.split(" ")[0]}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Security & Verification Guarantee */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero Bank Reference Leakage</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                All order descriptions use discrete reference IDs (e.g. &ldquo;PMA-1042&rdquo;). We never display prop or filming terminology on your bank statements.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>Immediate Packing Trigger</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Once payment is confirmed by our automated system, order tracking is generated within minutes for same-day dispatch before 2:00 PM AEST.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Lock className="w-4 h-4" />
                <span>Studio Tax Invoicing Available</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Registered production companies, film studios, and theater crews can request formal GST tax invoices for their production accounts.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16">
          <div className="text-center mb-8 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              Payment FAQ
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Frequently Asked Questions on Payments
            </h2>
          </div>

          <div className="space-y-3">
            {paymentFaqs.map((faq, i) => (
              <div
                key={i}
                className="border border-slate-800 rounded-xl bg-slate-900/50 p-5 space-y-2"
              >
                <h3 className="font-semibold text-white text-sm">
                  {faq.question}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
