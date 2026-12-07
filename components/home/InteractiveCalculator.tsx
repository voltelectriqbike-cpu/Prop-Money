"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, CheckCircle2, PackageCheck, Sparkles, ArrowRight } from "lucide-react";

const denominations = [
  { value: 100, label: "$100 AUD", color: "from-emerald-500/20 to-emerald-950/40 border-emerald-500/50 text-emerald-400", hex: "#10b981", name: "Sir John Monash" },
  { value: 50, label: "$50 AUD", color: "from-amber-500/20 to-amber-950/40 border-amber-500/50 text-amber-400", hex: "#f59e0b", name: "David Unaipon" },
  { value: 20, label: "$20 AUD", color: "from-rose-500/20 to-rose-950/40 border-rose-500/50 text-rose-400", hex: "#f43f5e", name: "Mary Reibey" },
  { value: 10, label: "$10 AUD", color: "from-sky-500/20 to-sky-950/40 border-sky-500/50 text-sky-400", hex: "#0ea5e9", name: "Banjo Paterson" },
  { value: 5, label: "$5 AUD", color: "from-purple-500/20 to-purple-950/40 border-purple-500/50 text-purple-400", hex: "#a855f7", name: "Parliament House" },
];

const styles = [
  {
    id: "hero",
    name: "Hero Stacks (100% Double-Sided)",
    description: "Every single note is fully printed on both sides. Required for close-ups, peeling, and counting.",
    popular: true,
  },
  {
    id: "fillers",
    name: "Production Fillers (Vault & Duffel)",
    description: "Full-color printed top & bottom notes with matched-color centers. Best for packing briefcases & safes.",
    popular: false,
  },
  {
    id: "weathered",
    name: "Aged & Weathered (Gritty Street Drama)",
    description: "Individually creased, coffee-stained, and edge-tumbled for realistic crime and black-market scenes.",
    popular: false,
  },
];

export default function InteractiveCalculator() {
  const [selectedDenom, setSelectedDenom] = useState(100);
  const [selectedStyle, setSelectedStyle] = useState("hero");
  const [stacksCount, setStacksCount] = useState(5);

  const totalBills = stacksCount * 100;
  const simulatedDisplayValue = totalBills * selectedDenom;
  const weightGrams = Math.round(totalBills * 1.1); // approx 1.1g per polymer sheet
  const stackHeightMm = Math.round(stacksCount * 12); // ~12mm per 100 notes

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl shadow-slate-950/50 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-950 border border-emerald-800/80 text-emerald-400 text-xs font-semibold mb-2">
            <Calculator className="w-3.5 h-3.5" />
            Interactive Production Configurator
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Estimate Your Prop Cash Stack & Requirements
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Configure Australian denominations, finishing styles, and calculate realistic physical prop volume.
          </p>
        </div>

        <div className="text-right">
          <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold block">
            Camera-Ready Simulated Value
          </span>
          <span className="text-2xl md:text-3xl font-extrabold text-emerald-400 font-mono">
            ${simulatedDisplayValue.toLocaleString("en-AU")} AUD
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Step 1: Select Denomination */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
            1. Select Australian Denomination
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
            {denominations.map((d) => {
              const isSelected = selectedDenom === d.value;
              return (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setSelectedDenom(d.value)}
                  className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? `bg-slate-800/90 border-emerald-400 ring-1 ring-emerald-400/50`
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700 text-slate-300"
                  }`}
                >
                  <div>
                    <span className="font-bold text-white block text-sm">{d.label}</span>
                    <span className="text-[11px] text-slate-400">{d.name}</span>
                  </div>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Select Stack Grade */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
            2. Choose Screen Grade & Finish
          </label>
          <div className="space-y-2">
            {styles.map((s) => {
              const isSelected = selectedStyle === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedStyle(s.id)}
                  className={`w-full p-3.5 rounded-xl border text-left transition-all relative ${
                    isSelected
                      ? "bg-slate-800/90 border-emerald-400 ring-1 ring-emerald-400/50"
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700 text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-white text-xs sm:text-sm">{s.name}</span>
                    {s.popular && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                        <Sparkles className="w-2.5 h-2.5" /> Popular
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{s.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Stacks Quantity & Output Metrics */}
        <div className="space-y-4 bg-slate-950/60 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                3. Number of 100-Note Stacks
              </label>
              <span className="text-emerald-400 font-bold text-sm bg-slate-900 px-2.5 py-0.5 rounded border border-slate-700">
                {stacksCount} {stacksCount === 1 ? "Stack" : "Stacks"}
              </span>
            </div>

            <input
              type="range"
              min={1}
              max={50}
              value={stacksCount}
              onChange={(e) => setStacksCount(Number(e.target.value))}
              className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer mb-4"
            />

            {/* Quick preset buttons */}
            <div className="flex items-center gap-2 mb-6">
              {[1, 5, 10, 20, 50].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setStacksCount(num)}
                  className={`flex-1 py-1 text-xs rounded-md border font-medium transition-colors ${
                    stacksCount === num
                      ? "bg-emerald-600 text-white border-emerald-500"
                      : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            {/* Physical Specs Output */}
            <div className="space-y-2 text-xs border-t border-slate-800 pt-4">
              <div className="flex justify-between text-slate-400">
                <span>Total Individual Notes:</span>
                <span className="text-white font-medium">{totalBills.toLocaleString()} bills</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Combined Prop Weight:</span>
                <span className="text-white font-medium">approx. {weightGrams} grams</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Stack Height Profile:</span>
                <span className="text-white font-medium">approx. {stackHeightMm} mm</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Recommended Prop Case:</span>
                <span className="text-emerald-400 font-medium">
                  {stacksCount > 20 ? "Aluminum Vault Case" : stacksCount > 5 ? "Medium Pelican Case" : "Padded Courier Pouch"}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <Link
              href={`/contact?denom=${selectedDenom}&style=${selectedStyle}&stacks=${stacksCount}`}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 shadow-lg shadow-emerald-950/60 transition-all text-sm group"
            >
              <PackageCheck className="w-4 h-4" />
              <span>Inquire & Request Same-Day Quote</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-[10px] text-center text-slate-500 mt-2">
              Includes Certificate of Prop Authenticity &amp; same-day courier dispatch option.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
