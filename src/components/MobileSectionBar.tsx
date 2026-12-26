"use client";

import React, { useEffect, useRef, useState } from "react";

interface SectionItem {
  id: string;
  num: string;
  label: string;
}

const SECTIONS: SectionItem[] = [
  { id: "top", num: "00", label: "Overview" },
  { id: "methodology", num: "01", label: "Research Map" },
  { id: "ai-guide", num: "02", label: "AI Guide" },
  { id: "mentorship", num: "03", label: "Mentorship" },
  { id: "budget", num: "04", label: "Build Budget" },
  { id: "timeline", num: "05", label: "Timeline" },
  { id: "quality", num: "06", label: "Paper Quality" },
  { id: "publications", num: "07", label: "Papers" },
  { id: "projects", num: "08", label: "Student Wall" },
  { id: "network", num: "09", label: "Specialists" },
];

export function MobileSectionBar() {
  const [activeId, setActiveId] = useState<string>("top");
  const pillRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const activePill = pillRefs.current[activeId];
    if (activePill) {
      activePill.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeId]);

  const activeSection =
    SECTIONS.find((s) => s.id === activeId) || SECTIONS[0];

  return (
    <div className="lg:hidden bg-cream-dark/95 backdrop-blur-md border-b border-charcoal/10 px-3 py-2">
      <div className="flex items-center justify-between gap-2 mb-1.5 px-1">
        <span className="text-[10px] font-mono uppercase tracking-wider text-charcoal-light">
          Viewing Section
        </span>
        <span className="text-[11px] font-mono font-bold text-sage">
          {activeSection.num} · {activeSection.label}
        </span>
      </div>
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {SECTIONS.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <a
              key={sec.id}
              ref={(el) => {
                pillRefs.current[sec.id] = el;
              }}
              href={`#${sec.id}`}
              className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono transition-all ${
                isActive
                  ? "bg-sage text-gold-light font-semibold shadow-sm"
                  : "bg-cream text-charcoal-light border border-charcoal/10 hover:text-charcoal"
              }`}
            >
              <span className={isActive ? "text-gold" : "text-sage/70"}>
                {sec.num}
              </span>
              <span>{sec.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
