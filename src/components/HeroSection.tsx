"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Award,
  CheckCircle2,
  Compass,
  MessageCircle,
  Sparkles,
} from "lucide-react";

interface HeroSectionProps {
  mentor: {
    name: string;
    title: string;
    whatsappNumber: string;
    heroHeadline: string;
    heroSubheadline: string;
    credentials: { label: string; detail: string }[];
  };
  selectedMethodologyName: string;
}

export function HeroSection({
  mentor,
  selectedMethodologyName,
}: HeroSectionProps) {
  const waUrl = `https://wa.me/${mentor.whatsappNumber}?text=${encodeURIComponent(
    `Hi Mentor Alman! I'm interested in ${selectedMethodologyName} research mentorship for university admissions.`
  )}`;

  return (
    <section id="top" className="relative overflow-hidden editorial-grid border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-light border border-gold/40 text-charcoal text-xs font-semibold tracking-wide uppercase">
              <Compass className="w-3.5 h-3.5 text-sage" />
              For Grades 10–12 · US & Global Admissions ECAs
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-charcoal leading-[1.08]">
              {mentor.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-charcoal-light max-w-2xl leading-relaxed">
              {mentor.heroSubheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#methodology"
                className="inline-flex items-center gap-2 bg-charcoal hover:bg-sage text-cream font-semibold px-6 py-3.5 rounded-full shadow-md transition-all text-sm sm:text-base"
              >
                Explore Research Map
                <ArrowDownRight className="w-4 h-4 text-gold" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-cream hover:bg-gold-light text-charcoal border-2 border-sage font-semibold px-6 py-3.5 rounded-full transition-all text-sm sm:text-base"
              >
                <MessageCircle className="w-4 h-4 text-sage" />
                WhatsApp Mentor Alman
              </a>
            </div>
          </motion.div>

          {/* Right Column: Visual Editorial Scorecard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="bg-cream border border-charcoal/15 rounded-2xl p-6 sm:p-7 shadow-[0_16px_40px_-15px_rgba(28,25,23,0.12)] relative">
              <div className="flex items-center justify-between border-b border-charcoal/10 pb-4 mb-5">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-sage font-semibold">
                    Lead Mentor Profile
                  </p>
                  <h2 className="font-serif text-2xl font-bold text-charcoal mt-0.5">
                    {mentor.name}
                  </h2>
                  <p className="text-xs text-charcoal-light">{mentor.title}</p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-sage text-gold-light flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
              </div>

              <div className="space-y-3">
                {mentor.credentials.map((cred) => (
                  <div
                    key={cred.label}
                    className="flex items-start gap-3 p-2.5 rounded-xl bg-cream-dark/70 border border-charcoal/5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                    <div className="flex-1 flex flex-wrap items-baseline justify-between gap-x-2">
                      <span className="text-sm font-semibold text-charcoal">
                        {cred.label}
                      </span>
                      <span className="text-xs text-charcoal-light font-mono">
                        {cred.detail}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-charcoal/10 flex items-center justify-between text-xs text-charcoal-light">
                <span className="inline-flex items-center gap-1.5 font-medium text-sage">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  100% Ethical · Zero AI-Slop Papers
                </span>
                <span className="font-mono">Dhaka · Global</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Credibility Strip */}
        <div className="mt-12 pt-8 border-t border-charcoal/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {mentor.credentials.map((c) => (
            <div key={c.label} className="space-y-0.5">
              <p className="text-xs font-mono uppercase tracking-wider text-sage font-semibold">
                {c.detail}
              </p>
              <p className="text-sm font-serif font-bold text-charcoal">
                {c.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
