"use client";

import React, { useState } from "react";
import { Coins, Lightbulb, Wrench, Award } from "lucide-react";
import type { MethodologyConfig } from "@/types/content";

interface BudgetPlannerProps {
  activeMethod: MethodologyConfig;
}

export function BudgetPlanner({ activeMethod }: BudgetPlannerProps) {
  const [budgetBdt, setBudgetBdt] = useState<number>(5000);
  const budgetUsd = Math.round(budgetBdt / 105);

  const tier =
    budgetBdt <= 4500 ? "low" : budgetBdt <= 9500 ? "mid" : "high";

  const tierInfo = {
    low: {
      label: "Lean Frugal Tier (৳2,000–৳4,500)",
      prototypes: [
        "Open-dataset ML / Climate analysis in Google Colab (৳0)",
        "PRISMA Systematic Literature Review with Zotero & Rayyan (৳0)",
        "Single-sensor Arduino/ESP32 breadboard prototype in PVC housing",
      ],
      sourcing:
        "Use Google Colab, Jamovi, Taguette, and local electronics shops (Patuatuli / TechShopBD). Repurpose plastic bottles, scrap PVC, and phone sensors.",
      note: activeMethod.budgetNotes.low,
    },
    mid: {
      label: "Prototype & Field Tier (৳5,000–৳9,500)",
      prototypes: [
        "Solar-powered water distillation + TDS/pH telemetry node",
        "TF-Luna LiDAR obstacle sweeper with 3D-printed servo mount",
        "Multi-school printed survey + statistical dashboard hosting",
      ],
      sourcing:
        "Order modular sensors + 3D print enclosures via local makerspaces. Use free CAD (Onshape) before spending a single taka on fabrication.",
      note: activeMethod.budgetNotes.mid,
    },
    high: {
      label: "Lab-Grade / Grant Tier (৳10,000–৳15,000)",
      prototypes: [
        "Custom Cartesian 3D printer build or custom PCB sensor array",
        "Multi-site field water/soil calibration kit with reference meters",
        "Cloud GPU runs + legitimate student conference/journal submission",
      ],
      sourcing:
        "Split hardware costs with a 2-person co-author team or apply for micro-grants (Stockholm Junior Water Prize Seed Fund, school STEM clubs).",
      note: activeMethod.budgetNotes.high,
    },
  }[tier];

  return (
    <section id="budget" className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/10 border border-sage/20 text-sage text-xs font-mono uppercase tracking-widest font-semibold mb-2">
            04 · Prototype &amp; Lab Materials Budget
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
            Real Research on a High-School Budget
          </h2>
          <p className="text-charcoal-light mt-2 text-base">
            Slide to your realistic budget (৳2,000–৳15,000 / $20–$150) to see
            what you can build, how to source locally, and how it applies to{" "}
            <span className="font-semibold text-sage">
              {activeMethod.shortName}
            </span>
            .
          </p>
        </div>

        <div className="bg-cream-dark/50 border border-charcoal/15 rounded-2xl p-6 sm:p-8 shadow-sm">
          {/* Slider Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-sage font-semibold">
                {tierInfo.label}
              </span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="font-serif text-4xl font-bold text-charcoal">
                  ৳{budgetBdt.toLocaleString()}
                </span>
                <span className="text-lg font-mono text-charcoal-light">
                  (~${budgetUsd} USD)
                </span>
              </div>
            </div>
            <div className="text-xs font-mono bg-gold-light border border-gold/40 px-3 py-1.5 rounded-lg text-charcoal">
              Track: {activeMethod.shortName}
            </div>
          </div>

          <input
            type="range"
            min={2000}
            max={15000}
            step={500}
            value={budgetBdt}
            onChange={(e) => setBudgetBdt(Number(e.target.value))}
            className="w-full alma-slider mb-2"
            aria-label="Research budget slider in BDT"
          />
          <div className="flex justify-between text-xs font-mono text-charcoal-light mb-8">
            <span>৳2,000 ($19)</span>
            <span>৳8,500 ($81)</span>
            <span>৳15,000 ($143)</span>
          </div>

          {/* 3-Column Breakdown */}
          <div className="grid lg:grid-cols-3 gap-5">
            <div className="bg-cream rounded-xl p-5 border border-charcoal/10">
              <div className="flex items-center gap-2 mb-3">
                <Coins className="w-4 h-4 text-gold" />
                <h3 className="font-serif font-bold text-lg text-charcoal">
                  {activeMethod.shortName} Plan
                </h3>
              </div>
              <p className="text-sm text-charcoal-light leading-relaxed">
                {tierInfo.note}
              </p>
            </div>

            <div className="bg-cream rounded-xl p-5 border border-charcoal/10">
              <div className="flex items-center gap-2 mb-3">
                <Wrench className="w-4 h-4 text-sage" />
                <h3 className="font-serif font-bold text-lg text-charcoal">
                  Realistic Prototypes
                </h3>
              </div>
              <ul className="space-y-2">
                {tierInfo.prototypes.map((p) => (
                  <li
                    key={p}
                    className="text-xs sm:text-sm text-charcoal-light flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sage mt-1.5 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-cream rounded-xl p-5 border border-charcoal/10 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-gold" />
                  <h3 className="font-serif font-bold text-lg text-charcoal">
                    Sourcing &amp; Free Tools
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-charcoal-light leading-relaxed">
                  {tierInfo.sourcing}
                </p>
              </div>
              <div className="pt-3 border-t border-charcoal/10 flex items-start gap-2 text-xs text-sage font-medium">
                <Award className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  Micro-Grant Tip: Competitions like SJWP &amp; local STEM fairs
                  offer seed funds once you have a V1 proof-of-concept.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
