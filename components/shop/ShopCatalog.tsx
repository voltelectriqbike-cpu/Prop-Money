"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Product, ProductCategory } from "@/lib/products";
import {
  Search,
  SlidersHorizontal,
  Star,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Flame,
} from "lucide-react";

interface ShopCatalogProps {
  initialProducts: Product[];
  categories: ProductCategory[];
}

export default function ShopCatalog({ initialProducts, categories }: ShopCatalogProps) {
  const searchParams = useSearchParams();
  const qParam = searchParams.get("q") || "";
  const catParam = searchParams.get("cat") || searchParams.get("category") || "";
  const urlKey = `${catParam}|${qParam}`;

  const resolvedInitialCategory = useMemo(() => {
    if (!catParam) return "all";
    const normalized = catParam.trim().toLowerCase();
    const matched = categories.find(
      (c) =>
        c.code.toLowerCase() === normalized ||
        c.slug.toLowerCase() === normalized ||
        c.name.toLowerCase().includes(normalized)
    );
    return matched ? matched.code : "all";
  }, [catParam, categories]);

  const [categoryOverride, setCategoryOverride] = useState<{ key: string; value: string } | null>(null);
  const [queryOverride, setQueryOverride] = useState<{ key: string; value: string } | null>(null);
  const [sortBy, setSortBy] = useState<string>("featured");

  const selectedCategory =
    categoryOverride && categoryOverride.key === urlKey ? categoryOverride.value : resolvedInitialCategory;
  const searchQuery =
    queryOverride && queryOverride.key === urlKey ? queryOverride.value : qParam;

  const setSelectedCategory = (value: string) => setCategoryOverride({ key: urlKey, value });
  const setSearchQuery = (value: string) => setQueryOverride({ key: urlKey, value });

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    // Category filter
    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          String(p.denomination).includes(q)
      );
    }

    // Sorting
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "bestseller") {
      list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }

    return list;
  }, [initialProducts, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="space-y-8">
      {/* Category Pills & Search Toolbar */}
      <div className="space-y-4">
        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search denominations, notes, currencies..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <span className="text-xs text-slate-400 whitespace-nowrap">
              Showing <strong className="text-emerald-400">{filteredProducts.length}</strong> products
            </span>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
              <select
                aria-label="Sort products by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="featured">Featured / Best Sellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Currency Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === "all"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white"
            }`}
          >
            All Currencies ({initialProducts.length})
          </button>

          {categories.map((cat) => {
            const count = initialProducts.filter((p) => p.category.toLowerCase() === cat.code.toLowerCase()).length;
            const isSelected = selectedCategory.toLowerCase() === cat.code.toLowerCase();
            return (
              <button
                key={cat.code}
                type="button"
                onClick={() => setSelectedCategory(cat.code)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white"
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? "bg-emerald-800 text-emerald-200" : "bg-slate-800 text-slate-400"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-slate-800 bg-slate-900/40 space-y-3">
          <p className="text-slate-400 text-sm">No products found matching &ldquo;{searchQuery}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const discountPercent =
              product.compareAtPrice > product.price
                ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
                : 0;

            return (
              <article
                key={product.id}
                className="group rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden flex flex-col justify-between hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-950/20 transition-all"
              >
                <div>
                  {/* Image Container */}
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative aspect-[4/3] block overflow-hidden bg-slate-950"
                  >
                    <Image
                      src={product.image}
                      alt={`${product.name} - Prop Money Australia`}
                      width={400}
                      height={300}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Floating Badges */}
                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
                      {product.isPromo && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-black uppercase tracking-wider shadow-sm animate-pulse">
                          <Flame className="w-2.5 h-2.5" /> Promo
                        </span>
                      )}
                      {product.isBestSeller && !product.isPromo && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                          <Sparkles className="w-2.5 h-2.5" /> Best Seller
                        </span>
                      )}
                      {discountPercent > 0 && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-rose-600/90 text-white text-[10px] font-bold">
                          Save {discountPercent}%
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-xs text-[10px] font-mono font-bold text-slate-300 border border-slate-800">
                      {product.faceValueDisplay}
                    </div>
                  </Link>

                  {/* Body Content */}
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span className="uppercase font-semibold tracking-wider text-emerald-400">
                        {product.categoryName}
                      </span>
                      <div className="flex items-center gap-1 text-amber-400">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-white text-xs">{product.rating}</span>
                        <span className="text-[10px] text-slate-500">({product.reviewCount})</span>
                      </div>
                    </div>

                    <h3 className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors line-clamp-2">
                      <Link href={`/product/${product.slug}`}>{product.name}</Link>
                    </h3>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>

                    <div className="pt-2 flex items-center gap-1 text-[11px] text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{product.priceVariations?.length || 6} Stack Sizes Available</span>
                    </div>
                  </div>
                </div>

                {/* Footer with Price & Actions */}
                <div className="p-4 border-t border-slate-800/80 bg-slate-950/40 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-medium">Starts from</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-extrabold text-emerald-400 font-mono">
                        ${product.price} AUD
                      </span>
                      {product.compareAtPrice > product.price && (
                        <span className="text-xs text-slate-500 line-through">
                          ${product.compareAtPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    href={`/product/${product.slug}`}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 transition-colors shadow-sm"
                  >
                    <span>View Stacks</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Prop Marking Trust Banner */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-semibold text-white text-sm">Official Cinematic Prop Marking Assurance</h2>
            <p className="text-slate-400 mt-0.5">
              All notes include mandatory non-negotiable reproduction markings for motion picture and training use under Section 22 Crimes (Currency) Act 1981.
            </p>
          </div>
        </div>

        <Link
          href="/film-prop-legal-guide"
          className="px-4 py-2 rounded-xl border border-slate-700 hover:border-emerald-500 text-white font-semibold whitespace-nowrap transition-colors"
        >
          Film &amp; Prop Legal Guide →
        </Link>
      </div>
    </div>
  );
}
