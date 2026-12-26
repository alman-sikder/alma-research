"use client";

import React, { useState } from "react";
import {
  Award,
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  FileSignature,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";

interface MentorshipPricingProps {
  whatsappNumber: string;
  selectedMethodologyName: string;
}

interface TierOption {
  id: "1m" | "2m" | "3m";
  duration: string;
  name: string;
  priceRange: string;
  effortLevel: string;
  idealFor: string;
  includes: string[];
}

const tiers: TierOption[] = [
  {
    id: "1m",
    duration: "1 Month",
    name: "Focused Paper Sprint",
    priceRange: "৳10,000 – ৳20,000",
    effortLevel: "Light–Moderate Effort · 2–3 hrs/week",
    idealFor:
      "Students with existing data, a finished prototype, or a systematic review who need full IMRaD paper writing & submission guidance.",
    includes: [
      "Research question sharpening & gap framing",
      "Full IMRaD paper writing guidance (we draft & refine together)",
      "Publication-grade charts, tables & citation hygiene",
      "Target journal / competition formatting & submission check",
    ],
  },
  {
    id: "2m",
    duration: "2 Months",
    name: "Standard Research & Paper",
    priceRange: "৳20,000 – ৳35,000",
    effortLevel: "Balanced Effort · 4–5 hrs/week",
    idealFor:
      "Most Grades 10–12 applicants building a fresh study or prototype from scratch alongside school & SAT prep.",
    includes: [
      "End-to-end topic selection, methodology & control design",
      "Low-cost prototype / dataset execution & statistical analysis",
      "Full collaborative paper writing & figure design together",
      "Co-authored submission to legitimate student journals / fairs",
    ],
  },
  {
    id: "3m",
    duration: "3 Months",
    name: "Deep-Dive Flagship Track",
    priceRange: "৳35,000 – ৳50,000",
    effortLevel: "High Effort · Intensive Lab / Hardware / Olympiad",
    idealFor:
      "Ambitious hardware/experimental builds, multi-site data collection, or flagship competitions (SJWP, CERN BL4S, ISEF-style).",
    includes: [
      "Multi-iteration prototype engineering or advanced ML/simulation",
      "Rigorous error-bar testing, sensitivity analysis & peer review",
      "Full manuscript co-writing, rebuttal prep & presentation deck",
      "Priority WhatsApp feedback & competition pitch coaching",
    ],
  },
];

export function MentorshipPricing({
  whatsappNumber,
  selectedMethodologyName,
}: MentorshipPricingProps) {
  const [selectedTierId, setSelectedTierId] = useState<"1m" | "2m" | "3m">("2m");
  const activeTier = tiers.find((t) => t.id === selectedTierId) || tiers[1];

  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi Mentor Alman! I'm interested in the ${activeTier.duration} (${activeTier.name}, ${activeTier.priceRange}) mentorship for ${selectedMethodologyName}. I'd love to be Principal Applicant and co-author a paper together.`
  )}`;

  return (
    <section
      id="mentorship"
      className="py-16 lg:py-24 bg-sage text-cream border-y border-sage-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-gold-light text-xs font-mono uppercase tracking-widest mb-3">
            <span>03 · Mentorship Program &amp; Pricing</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            1-on-1 Research &amp; Paper Mentorship (1–3 Months)
          </h2>
          <p className="text-cream/85 mt-2 text-base leading-relaxed">
            Mentorship fee is{" "}
            <span className="font-bold text-gold-light">
              ৳10,000 – ৳50,000
            </span>{" "}
            depending on time length (1–3 months) and effort required. You get{" "}
            <span className="underline decoration-gold underline-offset-4">
              full paper writing guidance and we do it together
            </span>
            —from idea to submission.
          </p>
        </div>

        {/* Authorship & Collaboration Banner */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white/10 border border-white/15 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-gold text-charcoal flex items-center justify-center shrink-0">
              <FileSignature className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-gold-light font-semibold">
                Authorship Guarantee
              </p>
              <h3 className="font-serif text-lg sm:text-xl font-bold mt-0.5">
                You Are Principal Applicant · I Am Co-Author
              </h3>
              <p className="text-xs sm:text-sm text-cream/80 mt-1 leading-relaxed">
                You hold the <strong className="text-white">Principal Applicant / First Author</strong>{" "}
                credit for university applications and competitions. Alman
                Sikder serves as your <strong className="text-white">Co-Author &amp; Mentor</strong>,
                guiding rigor, methodology, and publication standards.
              </p>
            </div>
          </div>

          <div className="bg-black/20 border border-white/10 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-sage-light text-gold-light flex items-center justify-center shrink-0 border border-white/15">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-gold-light font-semibold">
                Hands-On Co-Working
              </p>
              <h3 className="font-serif text-lg sm:text-xl font-bold mt-0.5">
                Full Paper Writing Guidance — Done Together
              </h3>
              <p className="text-xs sm:text-sm text-cream/80 mt-1 leading-relaxed">
                We don&apos;t just hand you templates. We co-work weekly on
                literature review, experimental/data work, IMRaD drafting,
                figures, and final proofreading so you truly own every word.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Duration / Pricing Selector */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {tiers.map((tier) => {
              const isSelected = tier.id === activeTier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-cream text-charcoal border-gold shadow-lg"
                      : "bg-white/10 hover:bg-white/15 text-cream border-white/15"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <CalendarClock
                        className={`w-4 h-4 ${
                          isSelected ? "text-sage" : "text-gold"
                        }`}
                      />
                      <span
                        className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                          isSelected ? "text-sage" : "text-gold-light"
                        }`}
                      >
                        {tier.duration}
                      </span>
                    </div>
                    <p className="font-serif text-lg sm:text-xl font-bold mt-1">
                      {tier.name}
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${
                        isSelected ? "text-charcoal-light" : "text-cream/75"
                      }`}
                    >
                      {tier.effortLevel}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`font-mono text-sm sm:text-base font-bold px-3 py-1 rounded-lg inline-block ${
                        isSelected
                          ? "bg-sage text-gold-light"
                          : "bg-black/25 text-gold-light"
                      }`}
                    >
                      {tier.priceRange}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Tier Details */}
          <div className="lg:col-span-7 bg-cream text-charcoal rounded-2xl p-6 sm:p-8 border border-gold/40 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-charcoal/10 mb-5">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-sage font-semibold">
                    Selected Plan · {activeTier.duration}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-0.5">
                    {activeTier.name}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-sage">
                    {activeTier.priceRange}
                  </span>
                  <span className="block text-[11px] font-mono text-charcoal-light">
                    Scaled by duration &amp; project effort
                  </span>
                </div>
              </div>

              <p className="text-sm text-charcoal-light leading-relaxed mb-5">
                <strong className="text-charcoal">Best for:</strong>{" "}
                {activeTier.idealFor}
              </p>

              <p className="text-xs font-mono uppercase tracking-wider text-sage font-semibold mb-3 flex items-center gap-1.5">
                <BookOpenCheck className="w-4 h-4 text-gold" />
                What We Do Together
              </p>
              <ul className="space-y-2.5 mb-6">
                {activeTier.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-charcoal/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-charcoal-light">
                <Award className="w-4 h-4 text-gold shrink-0" />
                <span>
                  Principal Applicant: <strong className="text-charcoal">You</strong>{" "}
                  · Co-Author: <strong className="text-charcoal">Alman Sikder</strong>
                </span>
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-sage hover:bg-sage-light text-cream font-semibold px-5 py-3 rounded-full shadow-md transition-all text-sm shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-gold-light" />
                Apply on WhatsApp
                <Sparkles className="w-3.5 h-3.5 text-gold-light" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
