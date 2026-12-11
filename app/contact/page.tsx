import { Suspense } from "react";
import { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ContactForm from "@/components/contact/ContactForm";
import {
  ShieldCheck,
  Mail,
  MapPin,
  Clock,
  Truck,
  Building,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Fast Dispatch Quote",
  description:
    "Request custom quotes for prop money Australia wide. Express courier dispatch to Sydney, Melbourne & Brisbane film studios.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: "Contact & Fast Quote | Australian Prop Money Dispatch",
    description:
      "Request custom quotes for Australian prop money. Express courier dispatch to Sydney, Melbourne & Brisbane film studios. Cinema-grade production notes.",
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.brandName,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Prop Money Australia Contact & Quote Desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Fast Quote | Australian Prop Money",
    description: "Request fast production quotes for compliant Australian prop money stacks.",
    images: [siteConfig.ogImage],
  },
};

export default function ContactPage() {
  const breadcrumbs = [{ label: "Contact & Fast Quote", href: "/contact" }];
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);

  const contactPointSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Prop Money Australia Contact & Studio Dispatch",
    url: `${siteConfig.url}/contact`,
    mainEntity: {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      image: siteConfig.ogImage,
      priceRange: "$$",
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.contact.address.streetAddress,
        addressLocality: siteConfig.contact.address.addressLocality,
        addressRegion: siteConfig.contact.address.addressRegion,
        postalCode: siteConfig.contact.address.postalCode,
        addressCountry: "AU",
      },
    },
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, contactPointSchema]} />

      <div className="min-h-screen bg-slate-950 pb-20">
        {/* Header Section */}
        <section className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800 py-10 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Breadcrumbs items={breadcrumbs} />

            <div className="mt-4 max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/80 text-emerald-400 text-xs font-semibold">
                <Truck className="w-3.5 h-3.5" />
                Same-Day Studio Dispatch Across Australia
              </div>

              {/* Strictly one H1 on the page */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Australian Prop Money Fast Quote & Studio Dispatch
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Connect with our Sydney production dispatch desk. Whether you need a single $100 hero stack for a close-up or a $1,000,000 vault setup, we deliver on time and 100% compliant.
              </p>
            </div>
          </div>
        </section>

        {/* 2-Column Contact Info + Form */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Direct Details & Production Protocols */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-6">
                <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Building className="w-5 h-5 text-emerald-400" />
                  Sydney Studio & Dispatch Desk
                </h2>

                <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Location Address:</strong>
                      <span>
                        {siteConfig.contact.address.streetAddress},{" "}
                        {siteConfig.contact.address.addressLocality}{" "}
                        {siteConfig.contact.address.addressRegion}{" "}
                        {siteConfig.contact.address.postalCode}, Australia
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">WhatsApp Live Chat Support:</strong>
                      <a
                        href={siteConfig.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-emerald-400 font-mono text-emerald-300"
                      >
                        {siteConfig.contact.whatsapp}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Sales &amp; Contact Inquiries:</strong>
                      <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-emerald-400">
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Operating & Courier Hours:</strong>
                      <span>{siteConfig.contact.supportHours}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 space-y-2">
                  <span className="font-semibold text-white block">Courier Delivery Windows:</span>
                  <p>• <strong>Sydney Metro:</strong> Same-day urgent courier (within 3 hours) or end-of-day delivery.</p>
                  <p>• <strong>Melbourne & Brisbane:</strong> Next-flight priority air courier (morning delivery).</p>
                  <p>• <strong>Adelaide & Perth:</strong> Express post courier (1–2 business days).</p>
                </div>
              </div>

              {/* Production Legal Clearance */}
              <div className="rounded-2xl border border-emerald-900/60 bg-emerald-950/30 p-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  Production Legal Clearance
                </div>
                <h3 className="text-base font-bold text-white">Certificate of Prop Authenticity</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every order includes a formal documentation pack detailing adherence to Section 22 of the Crimes (Currency) Act 1981, ready for local council filming permits and police area command notifications.
                </p>
              </div>
            </div>

            {/* Right Column: Lead Capture Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 backdrop-blur-sm">
                <div className="mb-6 space-y-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Request an Express Quote
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Fill out your shoot details below and our production manager will respond with exact pricing and dispatch confirmation.
                  </p>
                </div>

                <Suspense
                  fallback={
                    <div className="p-8 text-center text-slate-400 text-sm">
                      Loading quote form...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
