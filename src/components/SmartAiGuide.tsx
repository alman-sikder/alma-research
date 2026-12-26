"use client";

import React, { useState } from "react";
import { Check, Copy, ShieldAlert, Sparkles, CheckCircle2, XCircle } from "lucide-react";
import type { MethodologyConfig } from "@/types/content";

interface SmartAiGuideProps {
  activeMethod: MethodologyConfig;
}

const ethicalUses = [
  "Brainstorming narrow, falsifiable research questions from broad interests",
  "Debugging Python, R, Arduino, or ESP32 code and explaining error tracebacks",
  "Structuring outlines (IMRaD) and checking flow between paragraphs",
  "Polishing grammar, clarity, and conciseness on YOUR own drafted sentences",
];

const paperRuiningMistakes = [
  "Asking AI for citations (LLMs hallucinate DOIs, authors, and fake journals)",
  "Letting AI write whole Introduction/Discussion paragraphs (instant reviewer rejection)",
  "Generating synthetic or 'smoothed' survey/sensor data to fix noisy trials",
  "Pasting private participant interviews into public AI tools without consent",
];

export function SmartAiGuide({ activeMethod }: SmartAiGuideProps) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      // ignore clipboard fallback
    }
  };

  return (
    <section id="ai-guide" className="py-16 lg:py-24 bg-cream-dark/40 border-y border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-sage font-semibold mb-2">
            02 · Smart AI Usage Guide
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
            Use AI Like a Lab Assistant — Never Like a Ghostwriter
          </h2>
          <p className="text-charcoal-light mt-2 text-base">
            Admissions officers and journal editors detect AI-written prose
            instantly. Here is how to use AI ethically for{" "}
            <span className="font-semibold text-sage">{activeMethod.shortName}</span>{" "}
            without ruining your credibility.
          </p>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-cream rounded-2xl p-6 sm:p-7 border border-sage/25 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-sage text-cream flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-gold-light" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal">
                  Ethical AI Leverage
                </h3>
                <p className="text-xs text-sage font-medium">
                  Speeds up mechanics while keeping your thinking 100% yours
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              {ethicalUses.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal">
                  <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-cream rounded-2xl p-6 sm:p-7 border border-red-900/15 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-red-800 text-cream flex items-center justify-center">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal">
                  Paper-Ruining Mistakes
                </h3>
                <p className="text-xs text-red-700 font-medium">
                  Instant desk-rejection &amp; admissions red flags
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              {paperRuiningMistakes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal-light">
                  <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copy-Paste Student Prompts */}
        <div className="bg-charcoal text-cream rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold">
                Copy-Paste Prompts · {activeMethod.shortName}
              </span>
              <h3 className="font-serif text-2xl font-bold mt-1">
                Safe, High-Signal Prompts for Your Current Track
              </h3>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {activeMethod.aiPrompts.map((p, idx) => (
              <div
                key={p.label}
                className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono text-gold font-semibold">
                      {p.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(p.prompt, idx)}
                      className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-cream transition-colors"
                    >
                      {copiedIdx === idx ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-gold" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-cream/85 font-mono leading-relaxed">
                    {p.prompt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
