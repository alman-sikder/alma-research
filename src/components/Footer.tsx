import React from "react";
import Link from "next/link";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { AlmaLogo } from "./AlmaLogo";

interface FooterProps {
  whatsappNumber: string;
  selectedMethodologyName: string;
}

export function Footer({
  whatsappNumber,
  selectedMethodologyName,
}: FooterProps) {
  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi Mentor Alman! I visited ALMA Research and want to ask about ${selectedMethodologyName} mentorship.`
  )}`;

  return (
    <footer className="bg-charcoal text-cream py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <AlmaLogo size={38} />
            <div>
              <p className="font-serif font-bold text-lg text-cream">
                ALMA Research
              </p>
              <p className="text-xs text-cream/70">
                Visual Research Mentorship · Grades 10–12 &amp; Global
                Admissions
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-cream/80">
            <a href="#methodology" className="hover:text-gold transition-colors">
              Research Map
            </a>
            <a href="#ai-guide" className="hover:text-gold transition-colors">
              AI Ethics
            </a>
            <a href="#mentorship" className="hover:text-gold transition-colors">
              Mentorship
            </a>
            <a href="#budget" className="hover:text-gold transition-colors">
              Budget &amp; Timeline
            </a>
            <a href="#publications" className="hover:text-gold transition-colors">
              Publications
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 hover:text-gold transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-sage hover:bg-sage-light text-cream px-4 py-2 rounded-full text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-gold-light" />
              WhatsApp Alman
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/55 font-mono">
          <span>
            © {new Date().getFullYear()} ALMA Research · Mentored by Alman
            Sikder
          </span>
          <span>https://alma-research.vercel.app</span>
        </div>
      </div>
    </footer>
  );
}
