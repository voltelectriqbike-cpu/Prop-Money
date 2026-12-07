import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getOrganizationSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Studio Prop Supply",
  description:
    "Learn about Prop Money Australia, our Haymarket, Sydney studio dispatch hub, BOPP polymer banknote engineering, and nationwide courier logistics for film and TV.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: `About Us | ${siteConfig.brandName}`,
    description:
      "Australia's dedicated supplier of cinema-grade polymer prop money and multi-currency production currency from our Sydney dispatch desk.",
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.brandName,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Prop Money Australia Studio Craftsmanship",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Prop Money Australia | Cinema Prop Currency Studio",
    description:
      "Polymer substrate engineering, ARRI/RED camera-calibrated matte ink, and same-day studio dispatch across Australia.",
    images: [siteConfig.ogImage],
  },
};

export default function AboutPage() {
  const breadcrumbs = [{ label: "About Us", href: "/about" }];
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);
  const organizationSchema = getOrganizationSchema();

  const metrics = [
    { value: "500+", label: "Australian Film & TV Sets Supplied" },
    { value: "42", label: "Catalog SKUs Across 8 Currencies" },
    { value: "< 3 hrs", label: "Sydney Metro Urgent Courier Window" },
    { value: "100%", label: "Double-Sided Cinema Specimen Prints" },
  ];

  const capabilities = [
    {
      number: "01",
      title: "Polymer Substrate & Matte Ink Engineering",
      description:
        "Genuine Australian notes are printed on polymer, not cotton rag. Using paper bills in an Australian production creates stiff creases and flat microphone audio. Our synthetic BOPP polymer substrate matches the acoustic snap, weight, and tactile flexibility required on set while matte-gloss balanced inks prevent glare under studio ARRI and RED lighting.",
      icon: Camera,
      points: [
        "Camera-calibrated colour accuracy in crisp uncirculated or weathered finishes",
        "Acoustic polymer rustle and realistic rapid fanning for close-up inserts",
        "Overt statutory non-negotiable film markings for effortless production clearance",
      ],
    },
    {
      number: "02",
      title: "Studio-Grade Multi-Currency Logistics",
      description:
        "From Haymarket in Sydney, our dispatch hub supports feature films, drama series, commercial TVCs, music videos, and financial training academies across Melbourne, Brisbane, Gold Coast, Adelaide, and Perth.",
      icon: Truck,
      points: [
        "Same-day metro courier dispatch for urgent art department call-sheets",
        "Next-morning priority air freight to interstate studios and regional sets",
        "Australian Dollar (AUD), USD, CAD, GBP, EUR, NZD, CHF, and KWD stacks in stock",
      ],
    },
    {
      number: "03",
      title: "Statutory Markings & Production Paperwork",
      description:
        "Every stack ships with clear specimen markings, zero magnetic or intaglio anti-counterfeit interference, and a Certificate of Prop Authenticity for local council location permits and studio compliance records.",
      icon: ShieldCheck,
      points: [
        "Dimensional and visual compliance with Part II Crimes (Currency) Act guidance",
        "Zero optical scanner or currency-validator compatibility",
        "Complete documentation kit for police and location unit notifications",
      ],
    },
  ];

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={organizationSchema} />

      <div className="py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-16">
        <div className="space-y-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-emerald-400">
              Haymarket, Sydney · Studio Logistics
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance leading-[1.12]">
              Crafted for Australian Camera Departments &amp; Art Directors
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Prop Money Australia supplies hyper-realistic, double-sided polymer replica banknotes and strapped studio bundles engineered specifically for cinema, television, music videos, and bank teller training across Australia.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-1"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono tabular-nums">
                  {m.value}
                </div>
                <div className="text-xs text-slate-300 font-medium">{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Operational Capabilities */}
        <section className="space-y-8 border-t border-slate-800/80 pt-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              How We Build Cinema-Ready Currency
            </h2>
            <p className="text-sm text-slate-400">
              Every stack is inspected before wrapping to ensure clean edges, sharp typography, and consistent band tension on camera.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.number}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-mono font-semibold text-emerald-400">
                        {cap.number}. Studio Standard
                      </span>
                      <Icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-800/80 text-xs text-slate-300">
                    {cap.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* Studio Hub & Direct CTA */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
              <Building2 className="w-4 h-4" />
              <span>Sydney Studio &amp; Dispatch Headquarters</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Need Custom Briefcases or Urgent Shoot Dispatch?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Our production desk responds within two business hours with exact stock counts, weathered aging availability, and courier ETAs to your set.
            </p>
            <div className="flex items-start gap-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                {siteConfig.contact.address.streetAddress},{" "}
                {siteConfig.contact.address.addressLocality}{" "}
                {siteConfig.contact.address.addressRegion}{" "}
                {siteConfig.contact.address.postalCode}, Australia · WhatsApp{" "}
                {siteConfig.contact.whatsapp} · {siteConfig.contact.email}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/shop"
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>Browse Shop Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="w-full py-3.5 px-6 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>Contact Production Desk</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
