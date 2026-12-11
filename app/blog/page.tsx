import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { pillarPages } from "@/lib/pillars";
import JsonLd from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { ArrowRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Production Guides",
  description:
    "Read expert guides on prop money Australia wide, polymer cash staging, Crimes (Currency) Act rules, music video props, and teller training.",
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
  openGraph: {
    title: `Blog & Production Guides | ${siteConfig.brandName}`,
    description:
      "Technical guides for art directors, prop masters, music video directors, and training managers using Australian prop money.",
    url: `${siteConfig.url}/blog`,
    siteName: siteConfig.brandName,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Prop Money Australia Production Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prop Money Australia Blog & Production Guides",
    description:
      "Insights on polymer banknote props, camera calibration, statutory markings, and Australian set logistics.",
    images: [siteConfig.ogImage],
  },
};

export default function BlogPage() {
  const breadcrumbs = [{ label: "Blog & Guides", href: "/blog" }];
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);
  const articles = Object.values(pillarPages);

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Prop Money Australia Production Guides",
    description: metadata.description,
    url: `${siteConfig.url}/blog`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
      },
    },
    blogPost: articles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      description: article.metaDescription,
      image: siteConfig.ogImage,
      url: `${siteConfig.url}/${article.slug}`,
      mainEntityOfPage: `${siteConfig.url}/${article.slug}`,
      datePublished: `${article.lastUpdated}T09:00:00+11:00`,
      dateModified: `${article.lastUpdated}T09:00:00+11:00`,
      author: {
        "@type": "Organization",
        name: siteConfig.brandName,
        url: siteConfig.url,
      },
    })),
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={blogSchema} />

      <div className="py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-12">
        <div className="space-y-6 border-b border-slate-800 pb-10">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-emerald-400 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Production Notes · Compliance Briefings · Set Craft</span>
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance leading-[1.12]">
              Prop Money Production Guides &amp; Industry Blog
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Practical field guides for Australian prop masters, cinematographers, music video producers, and corporate training teams covering polymer note physics, statutory markings, and high-resolution close-up staging.
            </p>
          </div>
        </div>

        {/* Articles Grid */}
        <section aria-label="Published Production Guides" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, idx) => (
            <article
              key={article.slug}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-emerald-700/60 p-6 flex flex-col justify-between space-y-5 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono text-emerald-400 font-semibold">
                    0{idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.lastUpdated}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readingTime}</span>
                </div>

                <h2 className="text-lg font-bold text-white leading-snug">
                  <Link
                    href={`/${article.slug}`}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {article.metaDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <Link
                  href={`/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        {/* Bottom CTA */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-white">
              Need Specific Denominations or Custom Set Banding?
            </h2>
            <p className="text-sm text-slate-300">
              Browse all 42 in-stock prop currency packs or send your shoot brief directly to our sales team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/shop"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Visit Shop
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-medium transition-colors whitespace-nowrap"
            >
              Request Quote
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
