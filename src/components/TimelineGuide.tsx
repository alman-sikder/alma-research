"use client";

import React, { useState } from "react";
import { Calendar, Flag } from "lucide-react";
import type { MethodologyConfig } from "@/types/content";

interface TimelineGuideProps {
  activeMethod: MethodologyConfig;
}

export function TimelineGuide({ activeMethod }: TimelineGuideProps) {
  const [duration, setDuration] = useState<"4w" | "8w" | "12w">("8w");
  const milestones = activeMethod.timelines[duration];

  const options: { key: "4w" | "8w" | "12w"; label: string; sub: string }[] = [
    { key: "4w", label: "4-Week Sprint", sub: "Fast pre-deadline" },
    { key: "8w", label: "8-Week Standard", sub: "Recommended pace" },
    { key: "12w", label: "12-Week Deep Dive", sub: "Journal / Olympiad" },
  ];

  return (
    <section id="timeline" className="py-16 lg:py-20 bg-cream-dark/40 border-y border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/10 border border-sage/20 text-sage text-xs font-mono uppercase tracking-widest font-semibold mb-2">
              05 · Interactive Timeline Guide
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
              Your {activeMethod.shortName} Milestone Roadmap
            </h2>
            <p className="text-charcoal-light mt-2 text-base">
              Switch between 4-week, 8-week, and 12-week schedules based on your
              application or competition deadline.
            </p>
          </div>

          <div className="inline-flex bg-cream p-1.5 rounded-xl border border-charcoal/15 self-start">
            {options.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setDuration(opt.key)}
                className={`px-3.5 py-2 rounded-lg text-left transition-all ${
                  duration === opt.key
                    ? "bg-sage text-cream shadow-sm"
                    : "text-charcoal-light hover:text-charcoal"
                }`}
              >
                <p className="text-xs sm:text-sm font-semibold leading-none">
                  {opt.label}
                </p>
                <p
                  className={`text-[10px] font-mono mt-1 ${
                    duration === opt.key ? "text-gold-light" : "text-charcoal-light"
                  }`}
                >
                  {opt.sub}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Gantt-style Milestone Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((m, idx) => (
            <div
              key={m.phase}
              className="bg-cream rounded-2xl p-5 border border-charcoal/10 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Progress Bar Accent */}
              <div
                className="h-1.5 bg-sage/20 rounded-full mb-4 overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="h-full bg-sage rounded-full"
                  style={{ width: `${((idx + 1) / milestones.length) * 100}%` }}
                />
              </div>
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-sage font-semibold mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gold" />
                    {m.phase}
                  </span>
                  <span>Phase 0{idx + 1}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                  {m.title}
                </h3>
              </div>
              <div className="mt-4 pt-3 border-t border-charcoal/10 flex items-start gap-2">
                <Flag className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                <p className="text-xs text-charcoal-light">
                  <strong className="text-charcoal">Deliverable:</strong>{" "}
                  {m.deliverable}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
