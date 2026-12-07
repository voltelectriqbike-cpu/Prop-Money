"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { Product, PriceVariation } from "@/lib/products";
import {
  Star,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Package,
  Layers,
  ArrowRight,
  Flame,
  Sparkles,
  MessageCircle,
  FileCheck2,
} from "lucide-react";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [selectedVariation, setSelectedVariation] = useState<PriceVariation>(
    product.priceVariations && product.priceVariations.length > 0
      ? product.priceVariations[0]
      : {
          price: product.price,
          faceValue: 2500,
          faceValueDisplay: "$2,500",
          label: `$${product.price} - Base Stack`,
          shortLabel: "Standard Stack",
        }
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [addedNotice, setAddedNotice] = useState(false);

  const totalPrice = selectedVariation.price * quantity;
  const totalSimulatedValue = selectedVariation.faceValue * quantity;

  const handleAddToInquiry = () => {
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left Column: Image Gallery */}
      <div className="lg:col-span-6 space-y-4">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl group">
          <Image
            src={selectedImage}
            alt={`${product.name} - Prop Money Australia`}
            width={800}
            height={600}
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 50vw"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.isPromo && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-black uppercase tracking-wider shadow-md animate-pulse">
                <Flame className="w-3 h-3" /> {product.promoLabel || "Promo"}
              </span>
            )}
            {product.isBestSeller && !product.isPromo && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                <Sparkles className="w-3 h-3" /> Best Seller
              </span>
            )}
          </div>

          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-700 text-xs font-mono font-bold text-emerald-400">
            {product.faceValueDisplay} Note Profile
          </div>
        </div>

        {/* Gallery Thumbs */}
        {product.gallery && product.gallery.length > 1 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {product.gallery.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedImage(img)}
                className={`relative w-20 h-16 rounded-xl overflow-hidden border transition-all shrink-0 ${
                  selectedImage === img
                    ? "border-emerald-500 ring-2 ring-emerald-500/40"
                    : "border-slate-800 opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} angle ${idx + 1}`}
                  fill
                  sizes="80px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Fast Specs Callout */}
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-300">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-semibold block">Substrate</span>
            <span className="font-semibold text-white">{product.specifications?.substrate || "Polymer (BOPP)"}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-semibold block">Print Type</span>
            <span className="font-semibold text-emerald-400">Double-Sided</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-semibold block">Legal Status</span>
            <span className="font-semibold text-white">Cinema Specimen</span>
          </div>
        </div>
      </div>

      {/* Right Column: Title, Variations, & Ordering */}
      <div className="lg:col-span-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="uppercase font-bold tracking-wider text-emerald-400">
              {product.categoryName}
            </span>
            <div className="flex items-center gap-1.5 text-amber-400">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-bold text-white text-sm">{product.rating}</span>
              <span className="text-slate-400">({product.reviewCount} crew reviews)</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
            {product.name}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Dynamic Price Display */}
        <div className="p-4 rounded-2xl border border-slate-800 bg-slate-900/80 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-400 block font-medium">Selected Stack Price</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-emerald-400 font-mono">
                ${totalPrice.toLocaleString("en-AU")} AUD
              </span>
              {product.compareAtPrice > product.price && (
                <span className="text-sm text-slate-500 line-through">
                  ${(product.compareAtPrice * quantity).toLocaleString("en-AU")}
                </span>
              )}
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block">
              Simulated Face Value
            </span>
            <span className="text-base font-bold text-slate-200 font-mono">
              ${totalSimulatedValue.toLocaleString("en-AU")} Look
            </span>
          </div>
        </div>

        {/* Price Variations Selector */}
        {product.priceVariations && product.priceVariations.length > 0 && (
          <div className="space-y-2.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
              Choose Stack Size / Face Value:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.priceVariations.map((v, i) => {
                const isSelected = selectedVariation.price === v.price && selectedVariation.faceValue === v.faceValue;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedVariation(v)}
                    className={`p-3 rounded-xl border text-left transition-all relative ${
                      isSelected
                        ? "bg-slate-800/95 border-emerald-400 ring-1 ring-emerald-400/50"
                        : "bg-slate-900/50 border-slate-800 hover:border-slate-700 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-sm font-mono">
                        ${v.price} AUD
                      </span>
                      <span className="text-[11px] text-emerald-400 font-semibold">
                        {v.shortLabel}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 mt-0.5 block truncate">
                      {v.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantity and Actions */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center justify-between border border-slate-800 rounded-xl bg-slate-900 p-1 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-9 h-9 rounded-lg hover:bg-slate-800 text-white font-bold text-base flex items-center justify-center"
              >
                -
              </button>
              <span className="w-12 text-center text-sm font-bold text-white font-mono">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-9 h-9 rounded-lg hover:bg-slate-800 text-white font-bold text-base flex items-center justify-center"
              >
                +
              </button>
            </div>

            <Link
              href={`/checkout?product=${product.slug}&price=${selectedVariation.price}&qty=${quantity}&stack=${encodeURIComponent(
                selectedVariation.label
              )}`}
              className="flex-1 py-3.5 px-6 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 shadow-lg shadow-emerald-950/60 transition-all text-center flex items-center justify-center gap-2 text-sm"
            >
              <span>Instant Checkout (${totalPrice} AUD)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Accepted Payment Methods Callout */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-300">Accepted Payment Methods:</span>
              <Link href="/payment-methods" className="text-emerald-400 font-medium hover:underline">
                Payment Guide →
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold">
                ✓ PayID (Instant)
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700 font-semibold">
                ✓ Bank Transfer (EFT)
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 font-semibold">
                ✓ Crypto (BTC/USDT)
              </span>
              <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 font-semibold">
                ✓ Gift Cards (Apple/Steam)
              </span>
            </div>
          </div>

          {/* Quick Support Call */}
          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-400" />
              <span>Same-Day Sydney Courier Available</span>
            </div>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 flex items-center gap-1 text-slate-300 font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp: {siteConfig.contact.whatsapp}</span>
            </a>
          </div>
        </div>

        {/* Features Bullet List */}
        {product.features && product.features.length > 0 && (
          <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-white block">
              Key Cinematic Specifications:
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
