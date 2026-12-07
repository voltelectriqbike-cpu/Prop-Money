import { Suspense } from "react";
import { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import { products, productCategories } from "@/lib/products";
import JsonLd from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ShopCatalog from "@/components/shop/ShopCatalog";
import { ShoppingBag, Truck, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Shop Film & TV Currency Catalog",
  description:
    "Shop realistic prop money Australia wide for film, TV, and training. Polymer AUD, USD, GBP, and EUR stacks with express courier dispatch.",
  alternates: {
    canonical: `${siteConfig.url}/shop`,
  },
  openGraph: {
    title: "Shop Prop Money Australia | Film & TV Currency Catalog",
    description:
      "Shop authentic polymer prop money for film, TV, and training. Realistic AUD, USD, GBP, and EUR stacks with express courier dispatch across Australia.",
    url: `${siteConfig.url}/shop`,
    siteName: siteConfig.brandName,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Prop Money Australia Full Shop Catalog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop Prop Money Australia | Production Currency Catalog",
    description: "Browse 36+ realistic prop money stacks for film, TV, and photography.",
    images: [siteConfig.ogImage],
  },
};

export default function ShopPage() {
  const breadcrumbs = [{ label: "Shop Catalog", href: "/shop" }];
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Prop Money Australia Shop Catalog",
    description:
      "Complete catalog of compliant polymer prop money banknotes, movie stacks, and training currency.",
    url: `${siteConfig.url}/shop`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((prod, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteConfig.url}/product/${prod.slug}`,
        name: prod.name,
      })),
    },
  };

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, collectionSchema]} />

      <div className="min-h-screen bg-slate-950 pb-20">
        {/* Header Section */}
        <section className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800 py-10 lg:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Breadcrumbs items={breadcrumbs} />

            <div className="mt-4 max-w-4xl space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/80 text-emerald-400 font-semibold">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  42 Production Ready Banknote Stacks
                </span>

                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  100% Compliant Prop Currencies
                </span>

                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Truck className="w-3.5 h-3.5 text-emerald-400" />
                  Same-Day Express Courier Dispatch
                </span>
              </div>

              {/* Strict single H1 */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Shop Australian, Canadian, UK &amp; European Prop Money
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Explore our full catalog of film-grade polymer banknotes for Australian Dollars (AUD), Canadian Dollars (CAD), British Pounds (GBP), and Euros (EUR). Every stack includes authentic acoustic snap and statutory non-negotiable reproduction markings.
              </p>
            </div>
          </div>
        </section>

        {/* Catalog Body */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
          <Suspense
            fallback={
              <div className="p-12 text-center text-slate-400 text-sm">
                Loading prop money catalog...
              </div>
            }
          >
            <ShopCatalog initialProducts={products} categories={productCategories} />
          </Suspense>
        </section>
      </div>
    </>
  );
}
