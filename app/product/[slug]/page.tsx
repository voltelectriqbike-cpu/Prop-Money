import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/src/config/site";
import { products, getProductBySlug, getRelatedProducts } from "@/lib/products";
import JsonLd from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ProductDetailClient from "@/components/shop/ProductDetailClient";
import {
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  Sparkles,
  ArrowRight,
  Star,
  Film,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested prop money product could not be located.",
    };
  }

  const baseTitle = `${product.name} | ${siteConfig.brandName}`;
  const compactTitle = `${product.name} | ${siteConfig.shortName}`;
  const absoluteTitle =
    baseTitle.length <= 60
      ? baseTitle
      : compactTitle.length <= 60
        ? compactTitle
        : product.name.slice(0, 60);
  const fullTitle = baseTitle;
  const description = product.shortDescription.slice(0, 155);

  return {
    title: { absolute: absoluteTitle },
    description,
    alternates: {
      canonical: `${siteConfig.url}/product/${product.slug}`,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${siteConfig.url}/product/${product.slug}`,
      siteName: siteConfig.brandName,
      type: "website",
      images: [
        {
          url: product.image.startsWith("http") ? product.image : `${siteConfig.url}${product.image}`,
          width: 800,
          height: 600,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [product.image.startsWith("http") ? product.image : `${siteConfig.url}${product.image}`],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug, 4);

  const breadcrumbs = [
    { label: "Shop", href: "/shop" },
    { label: product.categoryName, href: `/shop?cat=${product.category}` },
    { label: product.name, href: `/product/${product.slug}` },
  ];

  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);

  const primaryImage = product.image.startsWith("http")
    ? product.image
    : `${siteConfig.url}${product.image}`;
  const productImages = Array.from(
    new Set([
      primaryImage,
      ...(product.gallery || []).map((img) =>
        img.startsWith("http") ? img : `${siteConfig.url}${img}`
      ),
    ])
  );

  const variations =
    product.priceVariations && product.priceVariations.length > 0
      ? product.priceVariations
      : [{ price: product.price, label: product.faceValueDisplay || "Standard Stack" }];

  const productOffers = variations.map((v) => ({
    "@type": "Offer",
    name: v.label,
    price: v.price,
    priceCurrency: "AUD",
    availability: product.inStock
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock",
    itemCondition: "https://schema.org/NewCondition",
    priceValidUntil: "2027-12-31",
    url: `${siteConfig.url}/product/${product.slug}`,
    seller: {
      "@id": `${siteConfig.url}/#organization`,
    },
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: {
        "@type": "MonetaryAmount",
        value: 15,
        currency: "AUD",
      },
      shippingDestination: {
        "@type": "DefinedRegion",
        addressCountry: "AU",
      },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 1,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 2,
          unitCode: "DAY",
        },
      },
    },
  }));

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    url: `${siteConfig.url}/product/${product.slug}`,
    image: productImages,
    description: product.fullDescription || product.shortDescription,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    offers: productOffers.length === 1 ? productOffers[0] : productOffers,
    ...(product.rating > 0 &&
      product.reviewCount > 0 && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
          bestRating: 5,
          worstRating: 1,
        },
      }),
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, productSchema]} />

      <div className="min-h-screen bg-slate-950 pb-20">
        {/* Navigation Breadcrumb Bar */}
        <section className="bg-slate-900/60 border-b border-slate-800/80 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        </section>

        {/* Product Interactive Main Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
          <ProductDetailClient product={product} />
        </section>

        {/* Detailed Product Specifications & Description */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* Detailed Description */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Detailed Cinematic Overview
                </h2>
                <div className="text-slate-300 text-sm leading-relaxed space-y-3">
                  <p>{product.fullDescription}</p>
                </div>

                {product.useCases && product.useCases.length > 0 && (
                  <div className="pt-4 border-t border-slate-800 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                      Approved Screen & Production Environments:
                    </span>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {product.useCases.map((uc, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700"
                        >
                          {uc}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Technical Specifications Table */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-emerald-400" />
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Technical Specifications
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <tbody className="divide-y divide-slate-800/80">
                      {Object.entries(product.specifications || {}).map(([key, val]) => (
                        <tr key={key} className="hover:bg-slate-800/30 transition-colors">
                          <td className="py-3 px-3 text-slate-400 font-semibold uppercase tracking-wider w-1/3">
                            {key.replace(/([A-Z])/g, " $1")}
                          </td>
                          <td className="py-3 px-3 font-medium text-white">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Compliance & Support Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-emerald-900/70 bg-emerald-950/30 p-6 space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  Production &amp; Prop Marking Standards
                </div>
                <h3 className="text-base font-bold text-white">Crimes (Currency) Act 1981</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  This prop product is manufactured exclusively for television, motion pictures, stage productions, and institutional training. Notes carry prominent, non-negotiable cinematic marks and omit genuine security foils.
                </p>
                <div className="pt-2">
                  <Link
                    href="/film-prop-legal-guide"
                    className="text-xs font-semibold text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    View Legal &amp; Prop Marking Guide <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-3">
                <h3 className="text-sm font-bold text-white">Need Custom Bundles or Props?</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Our Sydney art department can prepare custom distressed notes, briefcases, or safe loads on short notice.
                </p>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
                >
                  <span>Contact Prop Desk</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Related Production Currency Stacks
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  More camera-ready banknotes matching this production category.
                </p>
              </div>

              <Link
                href="/shop"
                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <article
                  key={rel.id}
                  className="group rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden flex flex-col justify-between hover:border-emerald-500/50 transition-all"
                >
                  <Link
                    href={`/product/${rel.slug}`}
                    className="relative aspect-[4/3] block overflow-hidden bg-slate-950"
                  >
                    <Image
                      src={rel.image}
                      alt={`${rel.name} - Prop Money Australia`}
                      width={300}
                      height={225}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] font-mono font-bold text-slate-300">
                      {rel.faceValueDisplay}
                    </div>
                  </Link>

                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-emerald-400">
                        {rel.categoryName}
                      </span>
                      <h3 className="font-bold text-white text-xs sm:text-sm group-hover:text-emerald-400 transition-colors line-clamp-2 mt-1">
                        <Link href={`/product/${rel.slug}`}>{rel.name}</Link>
                      </h3>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-emerald-400 font-mono">
                        ${rel.price} AUD
                      </span>
                      <Link
                        href={`/product/${rel.slug}`}
                        aria-label={`View stacks for ${rel.name}`}
                        className="text-xs text-slate-300 hover:text-white font-semibold flex items-center gap-1"
                      >
                        View Stacks <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
