"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle, ShieldCheck } from "lucide-react";
import { AlmaLogo } from "./AlmaLogo";
import { MobileSectionBar } from "./MobileSectionBar";

interface NavbarProps {
  announcement: {
    active: boolean;
    text: string;
    ctaLabel: string;
  };
  whatsappNumber: string;
  selectedMethodologyName: string;
}

export function Navbar({
  announcement,
  whatsappNumber,
  selectedMethodologyName,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi Mentor Alman! I'm exploring ${selectedMethodologyName} on ALMA Research and would love to discuss a research project.`
  )}`;

  const navLinks = [
    { href: "#methodology", label: "Research Map" },
    { href: "#ai-guide", label: "AI Ethics" },
    { href: "#mentorship", label: "Mentorship" },
    { href: "#budget", label: "Budget & Timeline" },
    { href: "#publications", label: "Papers" },
    { href: "#projects", label: "Student Wall" },
    { href: "#network", label: "Specialists" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {announcement.active && (
        <div className="bg-sage text-cream text-xs sm:text-sm py-2 px-4 text-center border-b border-sage-light">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="inline-block w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="font-medium">{announcement.text}</span>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gold underline-offset-4 text-gold-light hover:text-white font-semibold"
            >
              {announcement.ctaLabel} →
            </a>
          </div>
        </div>
      )}

      <nav className="bg-cream/95 backdrop-blur-md border-b border-charcoal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <AlmaLogo size={36} className="transition-transform group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg leading-none tracking-tight text-charcoal">
                ALMA <span className="text-sage">Research</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal-light">
                Visual Mentorship
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal-light hover:text-sage transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-light hover:text-charcoal px-2.5 py-1.5 rounded-lg border border-charcoal/15 hover:border-charcoal/30 transition-colors"
              title="Admin Panel"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-sage" />
              Admin
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-sage hover:bg-sage-light text-cream text-sm font-semibold px-4 py-2 rounded-full shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 text-gold-light" />
              WhatsApp Alman
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-charcoal hover:bg-cream-dark"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-cream border-b border-charcoal/10 px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-charcoal py-1.5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-charcoal/10 flex items-center gap-3">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal px-3 py-2 rounded-lg border border-charcoal/15"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-sage" />
                Admin
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-sage text-cream text-sm font-semibold px-4 py-2 rounded-full"
              >
                <MessageCircle className="w-4 h-4 text-gold-light" />
                WhatsApp Alman
              </a>
            </div>
          </div>
        )}
      </nav>

      <MobileSectionBar />
    </header>
  );
}
