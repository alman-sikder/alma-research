"use client";

import React from "react";
import {
  Award,
  BookMarked,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  HelpCircle,
  MessageCircle,
  Network,
  Users,
} from "lucide-react";
import type {
  Publication,
  SpecialistField,
  StudentProject,
} from "@/types/content";
import { ResearchVisual } from "./ResearchVisuals";

interface PublicationsAndProjectsProps {
  publications: Publication[];
  studentProjects: StudentProject[];
  specialistNetwork: SpecialistField[];
  philosophy: string;
  whatsappNumber: string;
  selectedMethodologyName: string;
}

export function PublicationsAndProjects({
  publications,
  studentProjects,
  specialistNetwork,
  philosophy,
  whatsappNumber,
  selectedMethodologyName,
}: PublicationsAndProjectsProps) {
  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi Mentor Alman! I'd like to start a ${selectedMethodologyName} research project and discuss mentorship.`
  )}`;

  const coreFields = specialistNetwork.filter((f) => f.type === "core");
  const networkFields = specialistNetwork.filter((f) => f.type === "network");

  return (
    <>
      {/* Mentor Showcase & Real Publications */}
      <section
        id="publications"
        className="py-16 lg:py-24 bg-cream-dark/40 border-y border-charcoal/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/10 border border-sage/20 text-sage text-xs font-mono uppercase tracking-widest font-semibold mb-2">
              07 · Award-Winning Research Papers
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
              Published &amp; Competition-Tested Papers
            </h2>
            <p className="text-charcoal-light mt-2 text-base">
              Real high-school &amp; mentor-led papers from Cambridge, Stockholm
              Junior Water Prize, CERN Beamline4School, and TEIEE—with visual
              schematics, problem statements, and solutions.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {publications.map((pub) => (
              <article
                key={pub.id}
                className="bg-cream rounded-2xl p-6 border border-charcoal/15 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <ResearchVisual
                    type={pub.visualType}
                    label="Paper & Schematic"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-gold-light text-charcoal font-semibold border border-gold/30">
                      {pub.badge}
                    </span>
                    <span className="text-xs font-mono text-charcoal-light">
                      {pub.year}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-charcoal leading-snug mb-2">
                    {pub.title}
                  </h3>
                  <p className="text-xs font-semibold text-sage mb-3 flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5" />
                    {pub.venue}
                  </p>

                  {pub.problem && pub.solution ? (
                    <div className="space-y-2.5 mb-4">
                      <div className="p-2.5 rounded-xl bg-cream-dark/70 border border-charcoal/10">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-red-800 font-semibold flex items-center gap-1 mb-0.5">
                          <HelpCircle className="w-3 h-3" />
                          Problem
                        </p>
                        <p className="text-xs text-charcoal-light leading-relaxed">
                          {pub.problem}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-sage-muted/60 border border-sage/20">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-sage font-semibold flex items-center gap-1 mb-0.5">
                          <CheckCircle2 className="w-3 h-3" />
                          Solution
                        </p>
                        <p className="text-xs text-charcoal leading-relaxed">
                          {pub.solution}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-charcoal-light leading-relaxed mb-4">
                      {pub.summary}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-charcoal/10 space-y-2">
                  <p className="text-xs text-charcoal">
                    <strong className="text-sage">Impact:</strong> {pub.impact}
                  </p>
                  <span className="inline-block text-[11px] font-mono text-charcoal-light bg-cream-dark px-2 py-0.5 rounded">
                    {pub.methodology}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Student Projects & Scholarship Success Wall */}
      <section id="projects" className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/10 border border-sage/20 text-sage text-xs font-mono uppercase tracking-widest font-semibold mb-2">
                08 · High-School Prototypes &amp; Projects
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                Award-Winning Student Projects, Prototypes &amp; Papers
              </h2>
              <p className="text-charcoal-light mt-2 text-base">
                Visual blueprints, real-world problems, and engineered solutions
                built by high-school students on student budgets.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {studentProjects.map((proj) => (
              <div
                key={proj.id}
                className="bg-cream-dark/45 border border-charcoal/15 rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <ResearchVisual
                    type={proj.visualType}
                    label={proj.category}
                  />

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-md font-semibold ${
                        proj.isSampleCase
                          ? "bg-gold-light text-charcoal border border-gold/40"
                          : "bg-sage text-gold-light"
                      }`}
                    >
                      {proj.outcomeBadge}
                    </span>
                    <FolderGit2 className="w-4 h-4 text-charcoal-light shrink-0" />
                  </div>

                  <h3 className="font-serif text-lg font-bold text-charcoal leading-snug mb-3">
                    {proj.title}
                  </h3>

                  {proj.problem && proj.solution ? (
                    <div className="space-y-2 mb-4">
                      <div className="p-2.5 rounded-lg bg-cream border border-charcoal/10">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-red-800 font-semibold mb-0.5">
                          Problem
                        </p>
                        <p className="text-xs text-charcoal-light leading-relaxed">
                          {proj.problem}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-lg bg-sage-muted/70 border border-sage/20">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-sage font-semibold mb-0.5">
                          Solution
                        </p>
                        <p className="text-xs text-charcoal leading-relaxed">
                          {proj.solution}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs sm:text-sm text-charcoal-light leading-relaxed mb-4">
                      {proj.summary}
                    </p>
                  )}
                </div>

                <div className="space-y-3 pt-3 border-t border-charcoal/10">
                  <div className="flex items-center justify-between text-xs font-mono text-charcoal">
                    <span>Build: {proj.budget}</span>
                    <span>{proj.duration}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tools.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-cream border border-charcoal/10 text-charcoal-light"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interdisciplinary & Specialist Network */}
      <section
        id="network"
        className="py-16 lg:py-24 bg-sage text-cream border-t border-sage-light"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-mono uppercase tracking-widest text-gold font-semibold">
                09 · Interdisciplinary Specialist Network
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
                Learn-by-Researching Across Every Field
              </h2>
              <p className="text-cream/85 text-sm sm:text-base leading-relaxed">
                {philosophy}
              </p>
              <div className="pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-semibold px-6 py-3.5 rounded-full shadow-md transition-all text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Discuss Your {selectedMethodologyName} Idea
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-gold-light mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Core Domains (Directly Mentored by Alman)
                </h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {coreFields.map((field) => (
                    <div
                      key={field.id}
                      className="bg-white/10 border border-white/15 rounded-xl p-4"
                    >
                      <p className="font-serif font-bold text-base mb-1">
                        {field.name}
                      </p>
                      <p className="text-xs text-cream/80 mb-2.5">
                        {field.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {field.topics.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/20 text-gold-light"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-gold-light mb-3 flex items-center gap-2">
                  <Network className="w-4 h-4" />
                  Peer Specialist Network (Alman Oversees Methodology &amp;
                  Publication)
                </h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {networkFields.map((field) => (
                    <div
                      key={field.id}
                      className="bg-black/15 border border-white/10 rounded-xl p-4"
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Users className="w-3.5 h-3.5 text-gold" />
                        <p className="font-serif font-bold text-base">
                          {field.name}
                        </p>
                      </div>
                      <p className="text-xs text-cream/75 mb-2.5">
                        {field.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {field.topics.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-cream/90"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
