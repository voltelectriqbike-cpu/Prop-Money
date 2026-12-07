import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { getOrganizationSchema, getWebSiteSchema, getFaqSchema } from "@/lib/schema";
import Accordion from "@/components/ui/Accordion";
import InteractiveCalculator from "@/components/home/InteractiveCalculator";
import {
  ShieldCheck,
  Film,
  Zap,
  Award,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  Scale,
  Building,
  Sparkles,
  Layers,
  ChevronRight,
  HelpCircle,
  Truck,
  MessageCircle,
  ExternalLink,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Prop Money Australia | Realistic Film & Polymer Cash Stacks",
  description:
    "Buy realistic prop money Australia wide for film, TV, music videos, and training. Polymer $5-$100 stacks with fast same-day dispatch.",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Prop Money Australia | Realistic Film & Polymer Cash Stacks",
    description:
      "Buy realistic prop money Australia wide for film, TV, music videos, and training. Polymer $5-$100 stacks with fast same-day dispatch.",
    url: siteConfig.url,
    siteName: siteConfig.brandName,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Prop Money Australia Cinema-Grade Polymer Currency Stacks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prop Money Australia | Realistic Film & Polymer Cash Stacks",
    description:
      "Buy realistic prop money Australia wide for film, TV, and training. Double-sided polymer $5-$100 stacks with same-day dispatch.",
    images: [siteConfig.ogImage],
  },
};

const homepageFaqs = [
  {
    question: "Is prop money Australia wide legal to buy and use for filming?",
    answer:
      "Yes, ordering and using prop money Australia wide for film, television, music videos, stage performances, and teller training is legal when manufactured as non-negotiable film props under Section 22 of the Crimes (Currency) Act 1981. Our prop notes include clear non-negotiable markings, altered dimensions, and omit genuine security holograms.",
  },
  {
    question: "What makes our Prop Money Australia range look realistic on 4K/8K cameras?",
    answer:
      "Our Prop Money Australia production notes use a specialized biaxially oriented polypropylene (BOPP) synthetic polymer substrate that replicates the tactile weight, flex, and acoustic rustle of authentic currency. Our ink formulation features a balanced matte-gloss finish to prevent glare under ARRI and RED cinema lighting.",
  },
  {
    question: "What is the difference between Hero Stacks and Production Filler Stacks?",
    answer:
      "Hero Stacks contain 100 individual notes that are 100% fully printed front and back in high resolution, designed for close-up shots where an actor counts, peels, or handles individual bills. Production Filler Stacks feature fully printed top and bottom notes with matched-color blank center notes, making them the budget-efficient standard for filling duffel bags, briefcases, and vault sets.",
  },
  {
    question: "How fast can you dispatch prop cash to Sydney and Melbourne film studios?",
    answer:
      "We provide same-day courier dispatch for orders placed before 2:00 PM AEST directly to production studios in Sydney (such as Disney Studios Australia), and overnight priority air dispatch to Melbourne (Docklands Studios), Brisbane, Gold Coast, Adelaide, and Perth.",
  },
  {
    question: "Can these prop notes be used as legal tender or in automated cash machines?",
    answer:
      "No. Our prop money is strictly non-negotiable and possesses zero legal tender value. It contains no magnetic inks, watermark devices, or micro-optics and will be instantly rejected by bank machines and optical scanners. Attempting to spend prop money as genuine currency is a serious federal offense under Australian law.",
  },
  {
    question: "Do you supply institutional training cash for Australian bank tellers?",
    answer:
      "Yes. We supply certified bank teller and cashier training packs to Australian commercial banks, credit unions, cash-in-transit security firms, and retail academies. Training packs feature oversized 'TRAINING ONLY' labels to ensure absolute internal audit safety and zero shrinkage.",
  },
];

export default function HomePage() {
  const orgSchema = getOrganizationSchema();
  const webSiteSchema = getWebSiteSchema();
  const faqSchema = getFaqSchema(homepageFaqs);

  return (
    <>
      <JsonLd schema={[orgSchema, webSiteSchema, faqSchema]} />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-6 sm:py-8 lg:py-10 bg-slate-950 border-b border-slate-800">
        {/* Hero Background Image */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/aistudio/prop_image_ef2e04d2.jpg"
            alt="Australian $100, $50, and $20 prop money stacks background"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/35" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-800/80 text-emerald-400 text-[11px] font-semibold shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{siteConfig.tagline}</span>
              </div>

              {/* Strictly one H1 per page containing primary keyword */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                <span className="text-white">Prop Money Australia</span> for Film, TV &amp; Stage Productions
              </h1>

              <p className="text-sm sm:text-base text-slate-100 max-w-xl mx-auto lg:mx-0 leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                Australia&apos;s trusted source for <strong>prop money Australia</strong> wide—hyper-realistic synthetic polymer banknotes ($5–$100) crafted with acoustic snap, anti-glare 4K camera ink, and statutory non-negotiable markings.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  href="/shop"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 rounded-xl shadow-lg shadow-emerald-950/50 transition-all transform hover:-translate-y-0.5"
                >
                  <span>Browse Shop (42 Products)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-100 bg-slate-900/85 hover:bg-slate-800 hover:text-white rounded-xl border border-slate-700 transition-all"
                >
                  <span>Request Custom Quote</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-3.5 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-xs text-slate-200 font-medium">Camera Ready Double-Sided</span>
                </div>
                <div className="flex items-center gap-2">
                  <Film className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-xs text-slate-200 font-medium">500+ Aussie Sets</span>
                </div>
                <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                  <Truck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-xs text-slate-200 font-medium">Express Dispatch</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual (Compact Above-The-Fold LCP Image) */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm lg:max-w-md lg:ml-auto rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl shadow-black/50 group">
                <div className="relative aspect-[16/9] w-full bg-white">
                  <Image
                    src="/assets/aistudio/mixed_bundle_7a3248f8.jpg"
                    alt="Australian prop money fanned bundle featuring $100, $50, $20, $10, and $5 polymer replica film notes"
                    width={800}
                    height={450}
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 448px"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-2 transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Overlaid Realism Strip */}
                <div className="px-3 py-2 bg-slate-900/95 border-t border-slate-800 text-[11px] text-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-semibold text-white">Double-Sided Camera Ready</span>
                  </div>
                  <span className="text-emerald-400 font-mono text-[10px] font-bold">NON-NEGOTIABLE</span>
                </div>

                {/* Sub-card specs */}
                <div className="px-3 py-2.5 bg-slate-950/95 grid grid-cols-3 gap-2 text-center text-[11px] border-t border-slate-800">
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase font-semibold">Substrate</span>
                    <span className="text-white font-medium">Polymer BOPP</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase font-semibold">Print Scale</span>
                    <span className="text-emerald-400 font-medium">Cinema Specimen</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase font-semibold">Finish</span>
                    <span className="text-white font-medium">Anti-Glare UV</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authority & Trust Marquee Bar */}
      <section className="bg-slate-900/90 border-b border-slate-800 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6 text-slate-400 text-xs">
          <div className="font-semibold uppercase tracking-wider text-slate-500">
            Trusted By{" "}
            <a
              href="https://www.screenaustralia.gov.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline inline-flex items-center gap-1"
            >
              Screen Australia <ExternalLink className="w-3 h-3" />
            </a>{" "}
            Crews &amp; Production Departments
          </div>
          <div className="flex flex-wrap items-center gap-8 text-slate-300 font-medium">
            <Link href="/shop" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
              <Building className="w-4 h-4 text-emerald-400" /> Sydney Feature Studios
            </Link>
            <Link href="/film-tv-prop-cash" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
              <Film className="w-4 h-4 text-emerald-400" /> Melbourne Television Series
            </Link>
            <Link href="/music-video-event-money" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
              <Award className="w-4 h-4 text-emerald-400" /> Commercial Advertising Lots
            </Link>
            <Link href="/training-bank-teller-cash" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
              <Scale className="w-4 h-4 text-emerald-400" /> Financial Security Academies
            </Link>
          </div>
        </div>
      </section>

      {/* Core Services / Products Grid */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            Complete Prop Money Australia Range
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Camera-Ready Prop Money Australia Currency Stacks
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Every Australian denomination reproduced for{" "}
            <Link href="/about" className="text-emerald-400 hover:underline font-medium">
              prop money Australia
            </Link>{" "}
            productions with strict non-negotiable markings, authentic color palettes, and realistic paper strapping bands.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md transition-colors"
            >
              <span>Shop All Prop Money Australia Stacks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/polymer-prop-money-australia"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-emerald-500/60 transition-colors"
            >
              <span>Polymer Specs &amp; Finishes</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Product 1: $100 Stacks */}
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-950/20 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-800/80 text-emerald-400 font-mono font-bold text-sm">
                  $100 AUD Polymer
                </span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Most Requested</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                $100 Sir John Monash Replica Stacks
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Rich emerald green polymer look. Perfect for corporate boardroom heist scenes, high-stakes poker matches, and luxury safe shots. Available in 100-note strapped bundles ($10,000 look).
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Double-sided full print or filler center options</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Authentic financial institution paper strap</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Clear statutory non-negotiable notice</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
              <Link
                href="/polymer-prop-money-australia"
                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
              >
                Explore $100 Details <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact?denom=100"
                className="px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
              >
                Inquire
              </Link>
            </div>
          </article>

          {/* Product 2: $50 Stacks */}
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between hover:border-amber-500/50 transition-all hover:shadow-xl hover:shadow-amber-950/20 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-amber-950 border border-amber-800/80 text-amber-400 font-mono font-bold text-sm">
                  $50 AUD Polymer
                </span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Film Industry Staple</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                $50 David Unaipon Production Bundles
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                The most circulating note in Australia, indispensable for crime thrillers, street cash exchanges, and ATM robbery scenes. Calibrated amber gold coloration.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Subtle micro-texture for realistic camera snap</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Available in crisp uncirculated or weathered</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Statutory dimensional parameters</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
              <Link
                href="/film-tv-prop-cash"
                className="text-xs font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
              >
                Explore $50 Details <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact?denom=50"
                className="px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
              >
                Inquire
              </Link>
            </div>
          </article>

          {/* Product 3: $20, $10, $5 Mixed Denominations */}
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between hover:border-rose-500/50 transition-all hover:shadow-xl hover:shadow-rose-950/20 group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-rose-950 border border-rose-800/80 text-rose-400 font-mono font-bold text-sm">
                  $20 / $10 / $5 AUD
                </span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Till & Register Packs</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-rose-400 transition-colors">
                Mixed Denomination Till Packs
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Vibrant red $20s, blue $10s, and mauve $5s designed for supermarket checkouts, convenience store robbery sequences, and realistic wallet contents.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Complete retail drawer set up in minutes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Tough, water-resistant synthetic polymer</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Eliminates high-value insurance liability on set</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
              <Link
                href="/polymer-prop-money-australia"
                className="text-xs font-semibold text-rose-400 hover:text-rose-300 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
              >
                View Mixed Stacks <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact?denom=mixed"
                className="px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
              >
                Inquire
              </Link>
            </div>
          </article>

          {/* Product 4: Aged & Distressed Street Cash */}
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between hover:border-slate-600 transition-all group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono font-bold text-sm">
                  Distressed & Dirty
                </span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Art Department Finish</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                Hand-Weathered Street Stacks
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Brand-new notes look out of place in gritty crime scenes. Our prop artisans hand-crumple, edge-stain, and coffee-tumble notes for lived-in authenticity.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Simulated heavy circulation wear</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Stained, folded, and distressed edges</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
              <Link
                href="/film-tv-prop-cash#aged-weathered"
                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
              >
                Explore Weathering <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact?style=weathered"
                className="px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
              >
                Inquire
              </Link>
            </div>
          </article>

          {/* Product 5: Bank Teller & Security Training */}
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between hover:border-blue-500/50 transition-all group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-blue-950 border border-blue-800/80 text-blue-400 font-mono font-bold text-sm">
                  Institutional Training
                </span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Corporate Grade</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                Bank Teller & Cashier Training Cash
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                For banks, credit unions, cash-in-transit guards, and retail staff. Practice rapid counting, sorting, and till balancing with zero vault risk or shrinkage.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>High-contrast &lsquo;TRAINING ONLY&rsquo; text</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>Eligible for corporate tax invoice (Net-30)</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
              <Link
                href="/training-bank-teller-cash"
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
              >
                Training Guide <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact?type=training"
                className="px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
              >
                Inquire
              </Link>
            </div>
          </article>

          {/* Product 6: Music Videos & Content Creators */}
          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col justify-between hover:border-purple-500/50 transition-all group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg bg-purple-950 border border-purple-800/80 text-purple-400 font-mono font-bold text-sm">
                  Music Video & Rain Guns
                </span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Creator Favorite</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                Cash Rain Gun Stacks & Mega Bundles
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Precision-cut notes that glide cleanly through motorized prop money shooters without jamming. Vibrant Australian hues pop on high-speed 120fps video.
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>Smooth feeding edge prevents money gun jams</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>Make it rain on set without losing thousands</span>
                </li>
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
              <Link
                href="/music-video-event-money"
                className="text-xs font-semibold text-purple-400 hover:text-purple-300 inline-flex items-center gap-1"
              >
                Music Video Stacks <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact?type=creator"
                className="px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
              >
                Inquire
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Comparison & Value Section: Cinema Props vs Illegal Fakes */}
      <section className="py-16 bg-slate-900/70 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 text-xs font-semibold">
              <Scale className="w-3.5 h-3.5" />
              Legal Risk Mitigation
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Why Filmmakers Avoid Cheap Unregulated Fakes
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Using uncertified counterfeit replicas risks severe criminal liability, on-set police seizures, and ruined shooting schedules. See how Prop Money Australia protects your production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Box 1: Illegal Counterfeits / Cheap Fakes */}
            <div className="rounded-2xl border border-rose-900/40 bg-slate-950 p-6 space-y-4">
              <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                <span>Cheap Overseas Novelty Fakes</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Imported without proper prop markings. Often lack mandatory statutory non-negotiable inscriptions, risking federal seizure at Australian customs under the{" "}
                <a
                  href="https://www.legislation.gov.au/Series/C2004A02488"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-300 underline hover:text-white inline-flex items-center gap-0.5"
                >
                  Crimes (Currency) Act 1981 <ExternalLink className="w-3 h-3" />
                </a>
                .
              </p>
              <div className="space-y-2 text-xs text-rose-300/80 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2">✕ Paper substrate tears and curls under studio lights</div>
                <div className="flex items-center gap-2">✕ Flares and reflects badly under anamorphic lenses</div>
                <div className="flex items-center gap-2">✕ Risk of police investigation if seen in public shoots</div>
              </div>
            </div>

            {/* Box 2: Prop Money Australia */}
            <div className="rounded-2xl border-2 border-emerald-500 bg-slate-900/90 p-6 space-y-4 relative shadow-xl shadow-emerald-950/40">
              <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider">
                Industry Standard
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Prop Money Australia Certified</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Custom-manufactured exclusively for cinema, television, and stage productions. Features permanent &lsquo;NON-NEGOTIABLE&rsquo; film markings while retaining 100% camera realism.
              </p>
              <div className="space-y-2 text-xs text-emerald-300 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2">✓ Synthetic polymer substrate with acoustic snap</div>
                <div className="flex items-center gap-2">✓ Anti-glare cinema UV ink balance</div>
                <div className="flex items-center gap-2">✓ Free Certificate of Prop Compliance for film permits</div>
                <div className="flex items-center gap-2">✓ Same-day local courier dispatch across Australia</div>
              </div>
            </div>

            {/* Box 3: Using Real Cash on Set */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>Using Genuine Legal Tender on Set</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Bringing $50,000 to $500,000 in genuine Australian cash on set introduces catastrophic security hazards, requires armed guards, and voids standard production insurance policies.
              </p>
              <div className="space-y-2 text-xs text-amber-300/80 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2">✕ Severe on-set robbery & crew extortion target</div>
                <div className="flex items-center gap-2">✕ Heavy insurance excess & security rider costs</div>
                <div className="flex items-center gap-2">✕ Inability to perform rain, stunt, or fire scenes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Production Configurator Section */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <InteractiveCalculator />
      </section>

      {/* Authority Content / The Production Hub Guide */}
      <section className="py-16 bg-slate-900/40 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                The Science of Prop Currency
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Engineered for Australian Cinematography & Sound Design
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Real Australian currency is manufactured using biaxially oriented polypropylene (BOPP) rather than cotton paper. Audiences subconsciously detect paper props because they fail to bend with the characteristic spring of authentic polymer notes.
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                Prop Money Australia solves this challenge. Our notes are produced using a specialized synthetic substrate that flexes, fans, and rustles on production lavalier and boom microphones exactly like real banknotes.
              </p>

              <div className="pt-4 grid grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <h3 className="font-semibold text-white mb-1">Water &amp; Sweat Proof</h3>
                  <p className="text-slate-400">Maintains structural integrity during rain machine shots and intense stunt sequences.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <h3 className="font-semibold text-white mb-1">Pre-Conditioned Edges</h3>
                  <p className="text-slate-400">Treated to eliminate static cling, allowing actors to count notes cleanly without fumbling.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Scale className="w-5 h-5 text-emerald-400" />
                  Explore Our Technical & Legal Hubs
                </h3>
                <p className="text-xs text-slate-400">
                  Dive into our detailed guides on statutory film markings, polymer specifications, and production guidelines:
                </p>

                <div className="space-y-3 pt-2">
                  <Link
                    href="/film-prop-legal-guide"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 flex items-center justify-between group transition-colors block"
                  >
                    <div>
                      <span className="font-semibold text-white text-xs sm:text-sm group-hover:text-emerald-400 transition-colors block">
                        Film &amp; Prop Legal Marking Guide
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Crimes (Currency) Act 1981, statutory markings, and lawful film usage.
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors shrink-0" />
                  </Link>

                  <Link
                    href="/polymer-prop-money-australia"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 flex items-center justify-between group transition-colors block"
                  >
                    <div>
                      <span className="font-semibold text-white text-xs sm:text-sm group-hover:text-emerald-400 transition-colors block">
                        Polymer Prop Money Australia
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Substrate flexural mechanics, camera optics, and $5 to $100 notes.
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors shrink-0" />
                  </Link>

                  <Link
                    href="/film-tv-prop-cash"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 flex items-center justify-between group transition-colors block"
                  >
                    <div>
                      <span className="font-semibold text-white text-xs sm:text-sm group-hover:text-emerald-400 transition-colors block">
                        Film & TV Prop Money Stacks
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Hero notes, background filler stacks, and distressed ransom bills.
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors shrink-0" />
                  </Link>

                  <Link
                    href="/training-bank-teller-cash"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 flex items-center justify-between group transition-colors block"
                  >
                    <div>
                      <span className="font-semibold text-white text-xs sm:text-sm group-hover:text-emerald-400 transition-colors block">
                        Bank Teller & Retail Training Cash
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Zero-risk cashier training currency with prominent audit warnings.
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors shrink-0" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive ~1,050-Word SEO Authority Guide for Target Keywords */}
      <section id="australian-prop-money-guide" className="py-20 bg-slate-900/60 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Main Section Header */}
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/80 text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Prop Money Australia Cinema &amp; Stage Currency Guide</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.18]">
              Where to Buy Prop Money Australia: Complete Guide to Polymer Film Cash &amp; Stage Stacks
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Whether you are sourcing{" "}
              <Link href="/film-tv-prop-cash" className="text-emerald-400 hover:underline font-medium">
                film prop money australia
              </Link>{" "}
              for a feature drama, ordering{" "}
              <Link href="/music-video-event-money" className="text-emerald-400 hover:underline font-medium">
                prop money for music videos australia
              </Link>
              , or booking <strong>stage prop money australia</strong> for live theatre, choosing realistic, lawfully marked{" "}
              <Link href="/polymer-prop-money-australia" className="text-emerald-400 hover:underline font-medium">
                prop money australia
              </Link>{" "}
              ensures every close-up frame looks convincing and clears production permits smoothly across Sydney, Melbourne, and Brisbane.
            </p>
          </div>

          {/* Deep Content Grid (~1,050 Words) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-slate-300 text-sm leading-relaxed">
            {/* Article 1 */}
            <article className="rounded-2xl border border-slate-800 bg-slate-950/70 p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Layers className="w-4 h-4" />
                <span>Polymer Substrate &amp; Camera Realism</span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Why Realistic Fake Money Australia Demands True Polymer Engineering
              </h3>
              <p>
                Production designers, directors, and prop masters looking to <strong>buy prop money australia</strong> quickly discover that cheap paper imitations look lifeless on digital cinema sensors. Since Australia pioneered polymer currency in 1988, local viewers and international streaming audiences immediately recognize the spring, semi-matte sheen, and unmistakable rustle of authentic Aussie banknotes. Generic paper novelties fold sharply, tear under stunt rigging, and catch harsh specular glare under 5600K daylight LED fixtures.
              </p>
              <p>
                Our double-sided <strong>australian prop money</strong> is printed on specialized synthetic biaxially oriented polypropylene (BOPP) engineered specifically for 4K, 6K, and 8K ARRI, RED, and Sony Venice cameras. Every <strong>australian prop money stack</strong> bends cleanly, spreads smoothly across poker felt, and produces crisp acoustic feedback on boom and lavalier microphones. Pre-conditioned, static-free edges mean actors can count bills rapidly without notes sticking together during tense dialogue takes.
              </p>
              <p>
                For close-up insert shots, our hero collections feature vibrant dual-pass matte UV inks calibrated for each denomination. Art departments regularly rely on our{" "}
                <Link href="/product/buy-counterfeit-100-australian-dollar-notes" className="text-emerald-400 hover:underline font-medium">
                  prop 100 dollar bills australia
                </Link>{" "}
                in signature emerald green alongside{" "}
                <Link href="/product/prop-50-australian-dollar-notes-for-sale" className="text-emerald-400 hover:underline font-medium">
                  prop 50 dollar notes australia
                </Link>{" "}
                in iconic amber gold, giving camera crews uncirculated crispness or tumbled weathered finishes ready straight out of the shipping carton.
              </p>
            </article>

            {/* Article 2 */}
            <article className="rounded-2xl border border-slate-800 bg-slate-950/70 p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Scale className="w-4 h-4" />
                <span>Statutory Markings &amp; Production Safety</span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Lawful Australia Prop Money vs. Unregulated Fake Australian Money Prop Searches
              </h3>
              <p>
                Creators searching online for a <strong>fake australian money prop</strong> or <strong>play money australian notes realistic</strong> enough for video often overlook the federal standards set under Part II of the{" "}
                <a
                  href="https://www.legislation.gov.au/Series/C2004A02488"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline font-medium inline-flex items-center gap-0.5"
                >
                  Crimes (Currency) Act 1981 <ExternalLink className="w-3 h-3" />
                </a>
                . Importing unmarked overseas imitations risks seizure and creates liability hazards on commercial sets. Professional productions rely on our{" "}
                <Link href="/film-prop-legal-guide" className="text-emerald-400 hover:underline font-medium">
                  prop money australia legal guide
                </Link>{" "}
                to source dedicated <strong>australia prop money</strong> manufactured exclusively for motion pictures, stage plays, photography, and institutional training.
              </p>
              <p>
                Every sheet of our <strong>aus prop money</strong> incorporates clear, overt non-negotiable markings including &ldquo;FOR FILM &amp; STAGE PROPS ONLY&rdquo; and &ldquo;SPECIMEN&rdquo; inscriptions, while intentionally omitting genuine holographic security foils, raised intaglio ink, and official executive signatures. For public location shoots, production units can also review guidance published by the{" "}
                <a
                  href="https://www.afp.gov.au/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline font-medium inline-flex items-center gap-0.5"
                >
                  Australian Federal Police <ExternalLink className="w-3 h-3" />
                </a>{" "}
                to keep cast and crew protected while filming with <strong>props money</strong>.
              </p>
              <p>
                Every dispatched carton includes a formal Certificate of Prop Authenticity for municipal film permits, location managers, and police unit notifications. Whether you need a single banded <strong>australian prop money stack</strong> for an indie short or fifty strapped bricks for an armoured vault sequence, our <strong>movie prop money australia</strong> catalog keeps producers protected from pre-production through wrap. Read more production insights in our{" "}
                <Link href="/blog" className="text-emerald-400 hover:underline font-medium">
                  Prop Money Australia blog
                </Link>
                .
              </p>
            </article>

            {/* Article 3 */}
            <article className="rounded-2xl border border-slate-800 bg-slate-950/70 p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Film className="w-4 h-4" />
                <span>Music Videos, Stage Theatre &amp; Multi-Currency Sets</span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Prop Money for Music Videos Australia, Stage Theatre &amp; Prop American Money
              </h3>
              <p>
                Modern hip-hop, drill, and pop visuals demand high-volume cash aesthetics without putting real bankrolls at risk on busy studio sets. Our{" "}
                <Link href="/music-video-event-money" className="text-emerald-400 hover:underline font-medium">
                  prop money for music videos australia
                </Link>{" "}
                features precision die-cut edges calibrated for electric cash cannons and money guns, preventing jams during 120fps slow-motion cash rain sequences. Meanwhile, theatrical designers sourcing <strong>stage prop money australia</strong> depend on our matte finish so harsh overhead spotlights never wash out denomination details for balcony audiences.
              </p>
              <p>
                Beyond local polymer banknotes, Australia hosts major Hollywood features and international streaming series supported by{" "}
                <a
                  href="https://www.ausfilm.com.au/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline font-medium inline-flex items-center gap-0.5"
                >
                  Ausfilm <ExternalLink className="w-3 h-3" />
                </a>{" "}
                that call for{" "}
                <Link href="/shop?category=USD" className="text-emerald-400 hover:underline font-medium">
                  prop american money
                </Link>{" "}
                on set. Alongside our <strong>prop money australia</strong> range in AUD ($5, $10, $20, $50, and $100), our warehouse stocks cinema-grade US Dollar stacks—plus Canadian Dollars, British Pounds, Euros, New Zealand Dollars, Swiss Francs, and Kuwaiti Dinars—allowing art directors to source every currency from one trusted{" "}
                <Link href="/about" className="text-emerald-400 hover:underline font-medium">
                  Australian prop money supplier
                </Link>
                .
              </p>
              <p>
                Corporate academies, retail chains, and gaming venues also use our{" "}
                <Link href="/training-bank-teller-cash" className="text-emerald-400 hover:underline font-medium">
                  play money australian notes realistic
                </Link>{" "}
                enough for tactile drawer drills to train new tellers and cash-in-transit staff safely without exposing live vault reserves.
              </p>
            </article>

            {/* Article 4 */}
            <article className="rounded-2xl border border-slate-800 bg-slate-950/70 p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Truck className="w-4 h-4" />
                <span>Sydney, Melbourne &amp; Brisbane Studio Delivery</span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Fast Dispatch for Prop Money Sydney, Prop Money Melbourne &amp; Prop Money Brisbane
              </h3>
              <p>
                Film schedules change overnight, and art departments rarely have weeks to wait on international freight. From our Haymarket, Sydney dispatch hub, we provide rapid local fulfillment for{" "}
                <Link href="/contact" className="text-emerald-400 hover:underline font-medium">
                  prop money sydney
                </Link>
                , delivering urgent same-day courier orders directly to Fox/Disney Studios Australia, inner-west soundstages, and location units within hours.
              </p>
              <p>
                Interstate crews booking <strong>prop money melbourne</strong> receive next-morning priority air courier delivery to Docklands Studios, Southbank production offices, and regional Victoria shoots. Likewise, crews needing <strong>prop money brisbane</strong> or Gold Coast Village Roadshow Studios stock benefit from overnight express air freight with discreet unmarked packaging and live courier tracking.
              </p>
              <p>
                Every order of <strong>film prop money australia</strong> or{" "}
                <Link href="/shop" className="text-emerald-400 hover:underline font-medium">
                  movie prop money australia
                </Link>{" "}
                supports streamlined{" "}
                <Link href="/payment-methods" className="text-emerald-400 hover:underline font-medium">
                  PayID, Bank Transfer, Crypto, and Gift Card checkout
                </Link>
                , with verified payment instructions emailed straight from our sales desk at{" "}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-emerald-400 hover:underline font-medium">
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </article>
          </div>

          {/* Core Applications & Wide Breakdown Banner */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-8 space-y-6">
            <div className="max-w-3xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Building className="w-4 h-4" />
                <span>Australian Production Sector Breakdown</span>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Choosing the Right Australian Prop Money Stack for Your Production
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                Match your camera distance, lighting rig, and scene action to the right finish across our <strong>realistic fake money australia</strong> range:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-slate-300">
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <Film className="w-4 h-4 text-emerald-400" />
                  Close-Up Hero Stacks
                </h4>
                <p className="text-slate-400 leading-relaxed">
                  Double-sided <strong>prop 100 dollar bills australia</strong> and <strong>prop 50 dollar notes australia</strong> built for macro lenses, hand-offs, and tabletop counting shots.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-400" />
                  Briefcase &amp; Vault Fillers
                </h4>
                <p className="text-slate-400 leading-relaxed">
                  High-volume <strong>australian prop money stack</strong> bundles strapped in custom bank bands to pack suitcases, safes, and duffel bags cleanly on budget.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  Cash Guns &amp; Stage FX
                </h4>
                <p className="text-slate-400 leading-relaxed">
                  Static-free <strong>prop money for music videos australia</strong> and <strong>stage prop money australia</strong> cut to feed smoothly through blasters and theatre rigging.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <Scale className="w-4 h-4 text-emerald-400" />
                  US &amp; Global Props
                </h4>
                <p className="text-slate-400 leading-relaxed">
                  In-stock <strong>prop american money</strong> alongside CAD, GBP, EUR, and NZD bundles dispatched alongside your local <strong>au prop money</strong> order.
                </p>
              </div>
            </div>

            {/* Nationwide Dispatch Footer Callout */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  <strong>Express Nationwide Fulfillment:</strong> Same-day <strong>prop money sydney</strong> courier plus overnight priority delivery for <strong>prop money melbourne</strong>, <strong>prop money brisbane</strong>, Adelaide, and Perth.
                </span>
              </div>

              <Link
                href="/shop"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold whitespace-nowrap shadow-md transition-colors inline-flex items-center gap-1.5"
              >
                <span>Buy Prop Money Australia</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {/* Authoritative Australian Screen & Statutory Outbound Links */}
            <div className="pt-4 border-t border-slate-800/60 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-slate-400">
              <span className="font-semibold text-slate-300 uppercase tracking-wider">
                Official Australian Resources:
              </span>
              <a
                href="https://www.legislation.gov.au/Series/C2004A02488"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline inline-flex items-center gap-1"
              >
                Crimes (Currency) Act 1981 <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://www.screenaustralia.gov.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline inline-flex items-center gap-1"
              >
                Screen Australia <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://www.ausfilm.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline inline-flex items-center gap-1"
              >
                Ausfilm Production Directory <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://www.afp.gov.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline inline-flex items-center gap-1"
              >
                Australian Federal Police <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section (Visible Accordion matching JSON-LD Schema) */}
      <section id="faq" className="py-16 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Prop Money Australia: Common Production &amp; Ordering Questions
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Everything production coordinators, prop masters, and content creators need to know about ordering{" "}
            <Link href="/shop" className="text-emerald-400 hover:underline font-medium">
              prop money Australia
            </Link>{" "}
            wide—covering statutory markings, delivery, and camera specs.
          </p>
        </div>

        <Accordion items={homepageFaqs} />
      </section>

      {/* High-Converting Bottom Lead Capture Banner */}
      <section className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-t border-slate-800 py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-700/60 text-emerald-300 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            Urgent Art Department Dispatch Available
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Need Prop Money Australia Wide On Set Tomorrow?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Direct same-day courier dispatch from{" "}
            <Link href="/shop" className="text-emerald-400 hover:underline font-medium">
              Prop Money Australia
            </Link>{" "}
            to Sydney, Melbourne, and Brisbane studios. Certificate of Prop Authenticity included.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-xl shadow-emerald-950/60 transition-all transform hover:-translate-y-0.5"
            >
              <span>Get Immediate Production Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-base font-medium text-slate-200 bg-slate-900/80 hover:bg-slate-800 rounded-xl border border-slate-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp {siteConfig.contact.whatsapp}</span>
            </a>
          </div>

          <p className="text-xs text-slate-400 pt-2">
            Non-negotiable film props only. Not legal tender. Compliant with{" "}
            <a
              href="https://www.legislation.gov.au/Series/C2004A02488"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline"
            >
              Crimes (Currency) Act 1981
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
