"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Cpu,
  FlaskConical,
  GitMerge,
  Layers,
  MessageSquareQuote,
  X,
  XCircle,
  ChevronRight,
  FileText,
} from "lucide-react";
import type { FlowchartNode, MethodologyConfig } from "@/types/content";

interface MethodologyExplorerProps {
  methodologies: MethodologyConfig[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  quantitative: <BarChart3 className="w-4 h-4" />,
  qualitative: <MessageSquareQuote className="w-4 h-4" />,
  experimental: <FlaskConical className="w-4 h-4" />,
  mixed: <GitMerge className="w-4 h-4" />,
  computational: <Cpu className="w-4 h-4" />,
  literature: <BookOpen className="w-4 h-4" />,
};

export function MethodologyExplorer({
  methodologies,
  selectedId,
  onSelect,
}: MethodologyExplorerProps) {
  const activeMethod =
    methodologies.find((m) => m.id === selectedId) || methodologies[0];
  const [activeNode, setActiveNode] = useState<FlowchartNode>(
    activeMethod.flowchart[0]
  );
  const [drawerOpen, setDrawerOpen] = useState<boolean>(true);

  const handleMethodChange = (id: string) => {
    onSelect(id);
    const next = methodologies.find((m) => m.id === id);
    if (next) {
      setActiveNode(next.flowchart[0]);
      setDrawerOpen(true);
    }
  };

  return (
    <section id="methodology" className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-sage font-semibold mb-2">
            01 · Interactive Research Map
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
            Pick Your Research Methodology
          </h2>
          <p className="text-charcoal-light mt-2 text-base">
            Select any of the 6 methodologies below. The flowchart, timeline, AI
            prompts, and budget guide across this page update automatically.
          </p>
        </div>

        {/* 6-Type Methodology Selector */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {methodologies.map((method) => {
            const isSelected = method.id === activeMethod.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => handleMethodChange(method.id)}
                className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2 ${
                  isSelected
                    ? "bg-sage text-cream border-sage shadow-md"
                    : "bg-cream-dark/60 hover:bg-cream-dark text-charcoal border-charcoal/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`p-1.5 rounded-lg ${
                      isSelected
                        ? "bg-sage-light text-gold-light"
                        : "bg-cream text-sage"
                    }`}
                  >
                    {iconMap[method.id] || <Layers className="w-4 h-4" />}
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-gold" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-sm leading-snug">
                    {method.shortName}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Methodology Banner */}
        <div className="bg-sage-muted/70 border border-sage/20 rounded-2xl p-5 sm:p-6 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sage text-cream">
                Active Track
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal">
                {activeMethod.name}
              </h3>
            </div>
            <p className="text-sm text-charcoal-light">{activeMethod.tagline}</p>
            <p className="text-xs text-sage font-medium">
              <strong>Best for:</strong> {activeMethod.bestFor}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeMethod.sampleTools.map((tool) => (
              <span
                key={tool}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-cream border border-charcoal/10 text-charcoal"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Visual Flowchart (6 Nodes) */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-serif text-xl font-bold text-charcoal">
              End-to-End Visual Flowchart{" "}
              <span className="text-sm font-sans font-normal text-charcoal-light">
                (Click any node to inspect checklists &amp; Do vs. Don&apos;t)
              </span>
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 relative">
            {activeMethod.flowchart.map((node, idx) => {
              const isNodeActive = drawerOpen && activeNode.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setActiveNode(node);
                    setDrawerOpen(true);
                  }}
                  className={`group relative text-left p-4 rounded-xl border transition-all ${
                    isNodeActive
                      ? "bg-charcoal text-cream border-charcoal shadow-lg -translate-y-0.5"
                      : "bg-cream hover:bg-cream-dark text-charcoal border-charcoal/15"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                        isNodeActive
                          ? "bg-gold text-charcoal"
                          : "bg-sage-muted text-sage"
                      }`}
                    >
                      0{node.step}
                    </span>
                    {idx < activeMethod.flowchart.length - 1 && (
                      <ChevronRight
                        className={`hidden lg:block w-4 h-4 ${
                          isNodeActive ? "text-gold" : "text-charcoal/30"
                        }`}
                      />
                    )}
                  </div>
                  <p className="font-serif font-bold text-base leading-tight">
                    {node.title}
                  </p>
                  <p
                    className={`text-xs mt-1 line-clamp-2 ${
                      isNodeActive ? "text-cream/80" : "text-charcoal-light"
                    }`}
                  >
                    {node.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Node Detail Drawer / Panel */}
        <AnimatePresence mode="wait">
          {drawerOpen && (
            <motion.div
              key={`${activeMethod.id}-${activeNode.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="bg-cream-dark/50 border border-charcoal/15 rounded-2xl p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4 border-b border-charcoal/10 pb-4 mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-sage font-semibold">
                    Step 0{activeNode.step} · {activeMethod.shortName}
                  </span>
                  <h4 className="font-serif text-2xl font-bold text-charcoal mt-0.5">
                    {activeNode.title}
                  </h4>
                  <p className="text-sm text-charcoal-light">
                    {activeNode.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-charcoal/10 text-charcoal-light"
                  aria-label="Close step detail"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Action Checklist */}
                <div className="bg-cream rounded-xl p-5 border border-charcoal/10">
                  <h5 className="font-semibold text-sm text-charcoal uppercase tracking-wider mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sage" />
                    Step Checklist
                  </h5>
                  <ul className="space-y-2.5">
                    {activeNode.checklist.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-charcoal-light flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Real Paper Example */}
                <div className="bg-cream rounded-xl p-5 border border-charcoal/10 flex flex-col justify-between">
                  <div>
                    <h5 className="font-semibold text-sm text-charcoal uppercase tracking-wider mb-3 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gold" />
                      Concrete Example
                    </h5>
                    <p className="text-sm text-charcoal leading-relaxed italic font-serif bg-gold-light/50 p-3.5 rounded-lg border border-gold/30">
                      &ldquo;{activeNode.paperExample}&rdquo;
                    </p>
                  </div>
                  <p className="text-xs text-charcoal-light mt-4">
                    Tip: Document this step in your lab/research notebook before
                    moving to Step 0{Math.min(6, activeNode.step + 1)}.
                  </p>
                </div>

                {/* Do vs Don't */}
                <div className="bg-cream rounded-xl p-5 border border-charcoal/10 space-y-4">
                  <div>
                    <h5 className="font-semibold text-xs text-sage uppercase tracking-wider mb-2">
                      Do This
                    </h5>
                    <ul className="space-y-1.5">
                      {activeNode.dos.map((d) => (
                        <li
                          key={d}
                          className="text-xs sm:text-sm text-charcoal flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-sage shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-charcoal/10">
                    <h5 className="font-semibold text-xs text-red-700 uppercase tracking-wider mb-2">
                      Avoid This Trap
                    </h5>
                    <ul className="space-y-1.5">
                      {activeNode.donts.map((d) => (
                        <li
                          key={d}
                          className="text-xs sm:text-sm text-charcoal-light flex items-start gap-2"
                        >
                          <XCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
