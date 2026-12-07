"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { products, getProductBySlug } from "@/lib/products";
import { paymentMethods, PaymentMethodInfo } from "@/lib/payments";
import { siteConfig } from "@/src/config/site";
import {
  Zap,
  Building2,
  Coins,
  Gift,
  CheckCircle2,
  ShieldCheck,
  Lock,
  Truck,
  ArrowRight,
  Mail,
  Info,
  Loader2,
  AlertCircle,
} from "lucide-react";

export default function CheckoutForm() {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product") || "buy-counterfeit-100-australian-dollar-notes";
  const initialQty = parseInt(searchParams.get("qty") || "1", 10);
  const initialPriceParam = parseInt(searchParams.get("price") || "", 10);
  const initialStack = searchParams.get("stack") || "";

  const product = useMemo(() => {
    return getProductBySlug(productSlug) || products[0];
  }, [productSlug]);

  const [quantity, setQuantity] = useState(initialQty > 0 ? initialQty : 1);
  const [selectedMethodId, setSelectedMethodId] = useState<PaymentMethodInfo["id"]>("payid");

  // Customer shipping state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Sydney");
  const [postcode, setPostcode] = useState("");
  const [deliverySpeed, setDeliverySpeed] = useState("sameday");
  const [customerNotes, setCustomerNotes] = useState("");

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderReference, setOrderReference] = useState("");

  const unitPrice = !isNaN(initialPriceParam) && initialPriceParam > 0 ? initialPriceParam : product.price;
  const deliveryFee = deliverySpeed === "sameday" ? 25 : 15;
  const totalPrice = unitPrice * quantity + deliveryFee;

  const selectedMethod = paymentMethods.find((m) => m.id === selectedMethodId) || paymentMethods[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          address,
          city,
          postcode,
          deliverySpeed,
          selectedMethodId,
          productSlug: product.slug,
          stackLabel: initialStack,
          requestedUnitPrice: unitPrice,
          quantity,
          customerNotes,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        orderReference?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setSubmitError(data.error || "Unable to place order. Please review your details.");
        setIsSubmitting(false);
        return;
      }

      setOrderReference(data.orderReference || `PMA-2026-${Math.floor(1000 + Math.random() * 9000)}`);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitError("Network error while submitting your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto rounded-2xl border border-emerald-500/60 bg-emerald-950/40 p-8 text-center space-y-6 animate-fadeIn">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto">
          <Mail className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase tracking-wider text-emerald-400 font-bold">
            Order Submitted • Payment Details Emailed
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Thank You, {fullName || "Customer"}!
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed max-w-lg mx-auto">
            Your production prop order has been confirmed. The payment instructions and account details for <strong className="text-white">{selectedMethod.name}</strong> have been sent directly to <strong className="text-emerald-400">{email}</strong>.
          </p>
        </div>

        {/* Reference Box */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5 text-left text-xs font-mono">
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Order Reference:</span>
            <span className="text-emerald-400 font-bold text-sm">{orderReference}</span>
          </div>
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Selected Payment:</span>
            <span className="text-white">{selectedMethod.name}</span>
          </div>
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Total Due:</span>
            <span className="text-white font-bold">${totalPrice} AUD</span>
          </div>
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Recipient Email:</span>
            <span className="text-emerald-400">{email}</span>
          </div>
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Delivery Address:</span>
            <span className="text-white">{address}, {city} {postcode}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Estimated Dispatch:</span>
            <span className="text-emerald-400 font-bold">
              {deliverySpeed === "sameday" ? "Same-Day Courier (within 3 hours)" : "Priority Air Express (Next Morning)"}
            </span>
          </div>
        </div>

        {/* Payment Reminders */}
        <div className="p-4 rounded-xl bg-slate-950/90 border border-emerald-900/50 text-xs text-slate-300 text-left space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <Info className="w-4 h-4" />
            <span>Check Your Email Inbox &amp; Spam Folder:</span>
          </div>
          <p className="leading-relaxed text-slate-400">
            Please check your inbox at <strong className="text-white">{email}</strong>. You will receive an official email containing the verified transfer information for your chosen method ({selectedMethod.name}) along with reference code <strong className="text-white">{orderReference}</strong>. Once paid, reply to the email or SMS for immediate release of your courier tracking label.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/shop"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors"
          >
            Browse More Prop Stacks
          </Link>
          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-semibold text-xs transition-colors"
          >
            WhatsApp Dispatch: {siteConfig.contact.whatsapp}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left Column: Shipping & Payment Method Details */}
      <div className="lg:col-span-7 space-y-8">
        {/* Step 1: Delivery Details */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
              1
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Delivery &amp; Studio Details
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Full Name / Recipient *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Jordan Miller"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Email Address (Payment Details Sent Here) *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@production.com.au"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Australian Mobile (Courier SMS) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0412 800 741"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                City / State *
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Sydney">Sydney, NSW (Same-Day Courier Available)</option>
                <option value="Melbourne">Melbourne, VIC (Overnight Priority)</option>
                <option value="Brisbane">Brisbane / Gold Coast, QLD</option>
                <option value="Perth">Perth, WA</option>
                <option value="Adelaide">Adelaide, SA</option>
                <option value="Canberra">Canberra, ACT</option>
                <option value="Hobart">Hobart, TAS</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Street Address / Studio Stage *
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="George St, Haymarket"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Postcode *
              </label>
              <input
                type="text"
                required
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="2000"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Delivery Speed Radio */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Select Courier Priority
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeliverySpeed("sameday")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  deliverySpeed === "sameday"
                    ? "bg-slate-800 border-emerald-400 ring-1 ring-emerald-400/50"
                    : "bg-slate-900/60 border-slate-800 text-slate-400"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white text-xs">Same-Day VIP Courier ($25)</span>
                  {deliverySpeed === "sameday" && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <span className="text-[11px] text-slate-400 block mt-1">
                  Dispatched in &lt; 3 hours across Sydney, next-flight interstate.
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDeliverySpeed("standard")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  deliverySpeed === "standard"
                    ? "bg-slate-800 border-emerald-400 ring-1 ring-emerald-400/50"
                    : "bg-slate-900/60 border-slate-800 text-slate-400"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white text-xs">Priority Air Express ($15)</span>
                  {deliverySpeed === "standard" && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <span className="text-[11px] text-slate-400 block mt-1">
                  Overnight delivery nationwide via Australia Post Express.
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Step 2: Payment Method Selector */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
              2
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Select Payment Method
            </h2>
          </div>

          {/* 4 Method Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {paymentMethods.map((m) => {
              const isSelected = selectedMethodId === m.id;
              const icons = {
                payid: Zap,
                bank_transfer: Building2,
                crypto: Coins,
                gift_card: Gift,
              };
              const Icon = icons[m.id];
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMethodId(m.id)}
                  className={`p-3.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-2 ${
                    isSelected
                      ? "bg-slate-800 border-emerald-400 ring-2 ring-emerald-500/40 text-white"
                      : "bg-slate-950/70 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isSelected ? "text-emerald-400" : "text-slate-500"}`} />
                  <span className="font-bold text-xs">{m.name.split(" ")[0]}</span>
                  <span className="text-[10px] text-emerald-400 font-medium">{m.speed.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Email Delivery Notice Banner for Selected Method */}
          <div className="rounded-xl border border-emerald-800/60 bg-emerald-950/30 p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <Mail className="w-4 h-4" />
              <span>{selectedMethod.name} Details Delivered via Email</span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              To ensure secure transactions and protect our production logistics, official payment details (including verified PayID address, BSB &amp; Account number, live Crypto deposit wallet, or Gift Card redemption link) are not displayed publicly and will be sent directly to <strong className="text-white font-mono">{email || "your provided email"}</strong> upon placing this order.
            </p>

            <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Zero surcharge or processing fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Instant email delivery with unique Order Reference Code</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Immediate dispatch clearance upon receipt confirmation</span>
              </div>
            </div>
          </div>

          {/* Optional Order Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Order Notes / Specific Payment Instructions (Optional):
            </label>
            <textarea
              rows={2}
              value={customerNotes}
              onChange={(e) => setCustomerNotes(e.target.value)}
              placeholder="e.g. Please send invoice made out to Miller Film Productions Pty Ltd, or specify preferred crypto coin..."
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Right Column: Order Summary & Place Order */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5 sticky top-24 backdrop-blur-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-base font-bold text-white tracking-tight">
              Order Summary
            </h3>
            <span className="text-xs text-emerald-400 font-semibold font-mono">
              AUD Currency
            </span>
          </div>

          {/* Selected Product Card */}
          <div className="flex gap-4 items-start bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <div className="relative w-20 h-16 rounded-lg overflow-hidden bg-slate-900 shrink-0">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="80px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="flex-1 space-y-1">
              <span className="text-[10px] font-bold text-emerald-400 uppercase">
                {product.categoryName}
              </span>
              <h4 className="text-xs font-bold text-white line-clamp-1">
                {product.name}
              </h4>
              <div className="text-[11px] text-slate-400">
                {initialStack || `${product.faceValueDisplay} Standard Stack`}
              </div>
            </div>
          </div>

          {/* Quantity Stepper */}
          <div className="flex items-center justify-between text-xs text-slate-300 border-b border-slate-800 pb-4">
            <span className="font-semibold">Quantity (Stacks):</span>
            <div className="flex items-center border border-slate-800 rounded-lg bg-slate-950 p-0.5">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 hover:bg-slate-800 rounded text-white font-bold flex items-center justify-center"
              >
                -
              </button>
              <span className="w-8 text-center font-bold text-white font-mono">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 hover:bg-slate-800 rounded text-white font-bold flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          {/* Pricing calculations */}
          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Subtotal ({quantity} stacks):</span>
              <span className="text-white font-mono font-medium">${unitPrice * quantity} AUD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">
                {deliverySpeed === "sameday" ? "Same-Day Courier Delivery:" : "Priority Air Express:"}
              </span>
              <span className="text-white font-mono font-medium">${deliveryFee} AUD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Payment Surcharge:</span>
              <span className="text-emerald-400 font-mono font-medium">0% (Free)</span>
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
              <div>
                <span className="text-sm font-bold text-white block">Total to Pay</span>
                <span className="text-[10px] text-slate-500">Includes Certificate of Prop Compliance</span>
              </div>
              <span className="text-2xl font-extrabold text-emerald-400 font-mono">
                ${totalPrice} AUD
              </span>
            </div>
          </div>

          {submitError && (
            <div className="p-3.5 rounded-xl border border-rose-900/60 bg-rose-950/40 text-xs text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Place Order Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 shadow-xl shadow-emerald-950/60 transition-all text-center flex items-center justify-center gap-2 text-sm group disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Order &amp; Dispatching Email...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Place Order &amp; Receive Payment Details (${totalPrice} AUD)</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>

          {/* Trust Guarantees */}
          <div className="space-y-2 pt-2 text-[11px] text-slate-400 border-t border-slate-800">
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Statutory Non-Negotiable Film Markings</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Discrete Packaging • No Currency Terms on Label</span>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
