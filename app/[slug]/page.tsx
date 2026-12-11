import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { pillarPages } from "@/lib/pillars";
import JsonLd from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getFaqSchema, getServiceSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Accordion from "@/components/ui/Accordion";
import {
  ShieldCheck,
  Clock,
  Calendar,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  FileCheck2,
  HelpCircle,
  Sparkles,
  Truck,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(pillarPages).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pillar = pillarPages[slug];

  if (!pillar) {
    return {
      title: "Page Not Found",
      description: "The requested production page could not be located.",
    };
  }

  return {
    title: pillar.metaTitle,
    description: pillar.metaDescription,
    alternates: {
      canonical: `${siteConfig.url}/${pillar.slug}`,
    },
    openGraph: {
      title: `${pillar.metaTitle} | ${siteConfig.brandName}`,
      description: pillar.metaDescription,
      url: `${siteConfig.url}/${pillar.slug}`,
      siteName: siteConfig.brandName,
      type: "article",
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: pillar.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pillar.metaTitle,
      description: pillar.metaDescription,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function PillarPage({ params }: PageProps) {
  const { slug } = await params;
  const pillar = pillarPages[slug];

  if (!pillar) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Guides & Stacks", href: "/blog" },
    { label: pillar.title, href: `/${pillar.slug}` },
  ];

  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);
  const faqSchema = getFaqSchema(pillar.faq);
  const serviceSchema = getServiceSchema({
    title: pillar.title,
    description: pillar.metaDescription,
    url: `/${pillar.slug}`,
  });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pillar.title,
    description: pillar.metaDescription,
    image: siteConfig.ogImage,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
      },
    },
    datePublished: `${pillar.lastUpdated}T09:00:00+11:00`,
    dateModified: `${pillar.lastUpdated}T09:00:00+11:00`,
    mainEntityOfPage: `${siteConfig.url}/${pillar.slug}`,
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, faqSchema, serviceSchema, articleSchema]} />

      <div className="min-h-screen bg-slate-950 pb-20">
        {/* Page Header Banner */}
        <section className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800 py-10 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Breadcrumbs items={breadcrumbs} />

            <div className="mt-4 max-w-4xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/80 text-emerald-400 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {pillar.badge}
                </span>

                <span className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  {pillar.readingTime}
                </span>

                <span className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  Updated {new Date(pillar.lastUpdated).toLocaleDateString("en-AU", { month: "short", year: "numeric" })}
                </span>
              </div>

              {/* Strict single H1 containing target keyword */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                {pillar.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                {pillar.heroSubheadline}
              </p>
            </div>
          </div>
        </section>

        {/* 2-Column Content Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Sidebar: Table of Contents & Quick Action Box */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-24 space-y-6">
                {/* Table of Contents Card */}
                <nav
                  aria-label="Table of Contents"
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-800 text-sm font-bold text-white uppercase tracking-wider">
                    <BookOpen className="w-4 h-4 text-emerald-400" />
                    <span>Table of Contents</span>
                  </div>
                  <ul className="space-y-2 text-xs">
                    {pillar.toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center justify-between py-1 group"
                        >
                          <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                          <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Quick Quote Box */}
                <div className="rounded-2xl border border-emerald-800/60 bg-emerald-950/40 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                    <Truck className="w-4 h-4" />
                    <span>Same-Day Dispatch</span>
                  </div>
                  <p className="text-base font-bold text-white">Need This Prop Currency on Set?</p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Express couriers to Sydney, Melbourne & Brisbane studios with official Certificate of Prop Authenticity.
                  </p>
                  <Link
                    href={`/contact?source=${pillar.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-950/40 transition-colors"
                  >
                    <span>Request Production Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Column: Semantic Article Content */}
            <article className="lg:col-span-8 space-y-12">
              {/* Overview Section */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {pillar.overview.heading}
                </h2>
                <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                  {pillar.overview.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 space-y-3 mt-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    Key Cinematic Highlights
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                    {pillar.overview.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Technical Specifications Grid */}
              <section id="specifications" className="space-y-4">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-emerald-400" />
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Technical Specifications & Denominations
                  </h2>
                </div>
                <div className="rounded-xl border border-slate-800 overflow-hidden bg-slate-900/40">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-900 border-b border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        <tr>
                          <th className="py-3 px-4">Item & Denomination</th>
                          <th className="py-3 px-4">Production Details</th>
                          <th className="py-3 px-4 text-right">Prop Classification</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {pillar.specifications.map((spec, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                            <td className="py-3.5 px-4 font-semibold text-white">{spec.name}</td>
                            <td className="py-3.5 px-4 text-slate-300">{spec.details}</td>
                            <td className="py-3.5 px-4 text-right">
                              <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/80 font-mono text-[10px] font-bold">
                                {spec.classification}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* Dynamic Sections */}
              {pillar.sections.map((section) => (
                <section key={section.id} id={section.id} className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {section.title}
                  </h2>
                  <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
                    {section.content.map((c, idx) => (
                      <p key={idx}>{c}</p>
                    ))}
                  </div>

                  {section.tips && section.tips.length > 0 && (
                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 space-y-2 mt-4">
                      <h3 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                        Production Master Tip:
                      </h3>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {section.tips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-emerald-400 font-bold">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              ))}

              {/* Visible On-Page FAQ Accordion */}
              <section id="frequently-asked-questions" className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-emerald-400" />
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Frequently Asked Questions
                  </h2>
                </div>
                <p className="text-xs text-slate-400">
                  Detailed answers regarding this production category and prop standards.
                </p>
                <Accordion items={pillar.faq} />
              </section>

              {/* Contextual Internal Links to Other Pillar Hubs */}
              <section className="space-y-4 pt-6 border-t border-slate-800">
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Related Production Currency Hubs
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pillar.relatedSlugs.map((relSlug) => {
                    const related = pillarPages[relSlug];
                    if (!related) return null;
                    return (
                      <Link
                        key={relSlug}
                        href={`/${related.slug}`}
                        className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-emerald-500/50 hover:bg-slate-900 transition-all group block"
                      >
                        <span className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors block mb-1">
                          {related.title}
                        </span>
                        <p className="text-[11px] text-slate-400 line-clamp-2">
                          {related.metaDescription}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </section>

              {/* Bottom Lead CTA Box */}
              <section className="rounded-2xl border border-emerald-800/80 bg-gradient-to-br from-emerald-950/60 to-slate-900 p-8 text-center space-y-4">
                <h2 className="text-2xl font-bold text-white">
                  Get Australian Prop Money Delivered for Your Shoot
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
                  Contact our Sydney dispatch team today with your scene requirements, required denominations, and shoot dates.
                </p>
                <div className="pt-2">
                  <Link
                    href={`/contact?slug=${pillar.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-950/50 transition-colors"
                  >
                    <span>Request Fast Custom Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </section>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
