"use client";

import React from "react";

export type VisualType =
  | "solar-still"
  | "cern-detector"
  | "luffa-bio"
  | "flood-node"
  | "lidar-bot"
  | "printer-3d"
  | "water-kit";

interface ResearchVisualProps {
  type?: VisualType | string;
  label?: string;
}

export function ResearchVisual({ type, label }: ResearchVisualProps) {
  return (
    <div className="relative w-full h-40 rounded-xl bg-cream-dark/80 border border-charcoal/10 overflow-hidden mb-4 flex items-center justify-center">
      {/* Subtle blueprint grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(47,72,56,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(47,72,56,0.08) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      {label && (
        <span className="absolute top-2 left-2.5 z-10 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-cream/90 border border-charcoal/10 text-sage font-semibold">
          {label}
        </span>
      )}

      {type === "solar-still" && (
        <svg viewBox="0 0 280 120" className="w-full h-full relative z-0 p-2">
          {/* Sun */}
          <circle cx="42" cy="28" r="12" fill="#C89B3C" opacity="0.9" />
          <path d="M58 34 L88 50 M54 44 L76 60" stroke="#C89B3C" strokeWidth="1.8" strokeDasharray="3 2" />
          {/* Sloped glass solar still */}
          <polygon points="75,92 175,92 175,54 75,38" fill="#E6ECE8" stroke="#2F4838" strokeWidth="2" />
          <line x1="75" y1="38" x2="175" y2="54" stroke="#C89B3C" strokeWidth="2.5" />
          {/* Saline water */}
          <rect x="82" y="76" width="86" height="12" fill="#3D5C48" opacity="0.6" />
          {/* Carbon filter column */}
          <rect x="195" y="48" width="24" height="44" rx="4" fill="#1C1917" stroke="#2F4838" strokeWidth="1.8" />
          <line x1="175" y1="68" x2="195" y2="68" stroke="#2F4838" strokeWidth="2" />
          <line x1="219" y1="84" x2="238" y2="84" stroke="#2F4838" strokeWidth="2" />
          {/* Clean water beaker */}
          <rect x="238" y="64" width="24" height="28" rx="3" fill="#F9F7F2" stroke="#2F4838" strokeWidth="1.8" />
          <rect x="240" y="74" width="20" height="16" fill="#C89B3C" opacity="0.35" />
          <text x="194" y="108" fontSize="8" fontFamily="monospace" fill="#1C1917">
            -85% TDS
          </text>
          <text x="76" y="108" fontSize="8" fontFamily="monospace" fill="#44403C">
            SOLAR STILL + CARBON
          </text>
        </svg>
      )}

      {type === "cern-detector" && (
        <svg viewBox="0 0 280 120" className="w-full h-full relative z-0 p-2">
          {/* Beamline */}
          <line x1="18" y1="60" x2="262" y2="60" stroke="#C89B3C" strokeWidth="2.5" strokeDasharray="5 3" />
          <polygon points="48,55 58,60 48,65" fill="#C89B3C" />
          {/* Detector layers */}
          <rect x="85" y="30" width="14" height="60" rx="2" fill="#2F4838" />
          <rect x="115" y="24" width="18" height="72" rx="2" fill="#3D5C48" stroke="#C89B3C" strokeWidth="1.5" />
          <rect x="150" y="20" width="24" height="80" rx="3" fill="#1C1917" stroke="#2F4838" strokeWidth="2" />
          <rect x="192" y="28" width="16" height="64" rx="2" fill="#2F4838" opacity="0.85" />
          {/* Particle scatter tracks */}
          <path d="M150 60 L235 28 M150 60 L242 48 M150 60 L230 92" stroke="#C89B3C" strokeWidth="1.6" />
          <text x="80" y="108" fontSize="8" fontFamily="monospace" fill="#1C1917">
            SCINTILLATOR + CHERENKOV BEAMLINE
          </text>
        </svg>
      )}

      {type === "luffa-bio" && (
        <svg viewBox="0 0 280 120" className="w-full h-full relative z-0 p-2">
          {/* Research Paper Sheet */}
          <rect x="26" y="16" width="102" height="90" rx="4" fill="#F9F7F2" stroke="#1C1917" strokeWidth="1.5" />
          <line x1="36" y1="28" x2="116" y2="28" stroke="#2F4838" strokeWidth="3" />
          <line x1="36" y1="36" x2="96" y2="36" stroke="#C89B3C" strokeWidth="2" />
          <rect x="36" y="44" width="36" height="24" fill="#E6ECE8" stroke="#2F4838" strokeWidth="1" />
          <rect x="78" y="44" width="38" height="24" fill="#EFECE4" />
          <line x1="36" y1="76" x2="116" y2="76" stroke="#44403C" strokeWidth="1.2" />
          <line x1="36" y1="84" x2="110" y2="84" stroke="#44403C" strokeWidth="1.2" />
          <line x1="36" y1="92" x2="98" y2="92" stroke="#44403C" strokeWidth="1.2" />
          {/* Absorption Bar Chart */}
          <rect x="148" y="22" width="110" height="82" rx="4" fill="#F9F7F2" stroke="#2F4838" strokeWidth="1.5" />
          <rect x="166" y="64" width="16" height="28" fill="#44403C" opacity="0.4" />
          <rect x="194" y="48" width="16" height="44" fill="#3D5C48" />
          <rect x="222" y="34" width="16" height="58" fill="#C89B3C" />
          <text x="158" y="100" fontSize="7" fontFamily="monospace" fill="#1C1917">
            CTRL   RAW   LUFFA
          </text>
        </svg>
      )}

      {type === "flood-node" && (
        <svg viewBox="0 0 280 120" className="w-full h-full relative z-0 p-2">
          {/* PVC Pole & ESP32 Box */}
          <rect x="64" y="22" width="12" height="82" fill="#E6ECE8" stroke="#2F4838" strokeWidth="1.8" />
          <rect x="44" y="26" width="52" height="28" rx="4" fill="#2F4838" />
          <circle cx="56" cy="40" r="4" fill="#C89B3C" />
          <circle cx="84" cy="40" r="4" fill="#C89B3C" />
          {/* Ultrasonic waves */}
          <path d="M62 58 Q70 64 78 58" fill="none" stroke="#C89B3C" strokeWidth="1.6" />
          <path d="M58 66 Q70 74 82 66" fill="none" stroke="#C89B3C" strokeWidth="1.6" />
          {/* Water level */}
          <path d="M24 88 Q50 82 76 88 T128 88" fill="none" stroke="#2F4838" strokeWidth="2.2" />
          {/* Cloud / SMS Alert */}
          <line x1="96" y1="36" x2="155" y2="36" stroke="#2F4838" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="155" y="22" width="96" height="32" rx="6" fill="#F9F7F2" stroke="#C89B3C" strokeWidth="1.8" />
          <text x="165" y="41" fontSize="9" fontFamily="monospace" fontWeight="bold" fill="#2F4838">
            SMS ALERT: 42cm
          </text>
          {/* Sluice Gate */}
          <rect x="168" y="68" width="70" height="34" rx="4" fill="#1C1917" />
          <text x="176" y="88" fontSize="8" fontFamily="monospace" fill="#F5ECD7">
            GATE: OPEN
          </text>
        </svg>
      )}

      {type === "lidar-bot" && (
        <svg viewBox="0 0 280 120" className="w-full h-full relative z-0 p-2">
          {/* Polar Radar Map */}
          <circle cx="195" cy="62" r="42" fill="#F9F7F2" stroke="#2F4838" strokeWidth="1.5" />
          <circle cx="195" cy="62" r="26" fill="none" stroke="#2F4838" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="195" cy="62" r="10" fill="none" stroke="#2F4838" strokeWidth="1" />
          <line x1="195" y1="62" x2="225" y2="36" stroke="#C89B3C" strokeWidth="2" />
          <circle cx="222" cy="40" r="3.5" fill="#1C1917" />
          <circle cx="176" cy="45" r="3.5" fill="#1C1917" />
          <circle cx="212" cy="84" r="3.5" fill="#1C1917" />
          {/* Hardware Rig */}
          <rect x="34" y="68" width="84" height="22" rx="4" fill="#2F4838" />
          <rect x="56" y="46" width="40" height="22" rx="3" fill="#1C1917" stroke="#C89B3C" strokeWidth="1.5" />
          <circle cx="68" cy="57" r="4" fill="#C89B3C" />
          <circle cx="84" cy="57" r="4" fill="#C89B3C" />
          <line x1="96" y1="57" x2="152" y2="57" stroke="#C89B3C" strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="36" y="106" fontSize="8" fontFamily="monospace" fill="#1C1917">
            TF-LUNA SERVO SWEEP
          </text>
        </svg>
      )}

      {type === "printer-3d" && (
        <svg viewBox="0 0 280 120" className="w-full h-full relative z-0 p-2">
          {/* Gantry Frame */}
          <rect x="65" y="18" width="100" height="84" fill="none" stroke="#1C1917" strokeWidth="4" />
          <line x1="65" y1="46" x2="165" y2="46" stroke="#2F4838" strokeWidth="3" />
          {/* Extruder */}
          <rect x="105" y="38" width="20" height="18" rx="2" fill="#C89B3C" />
          <polygon points="111,56 119,56 115,64" fill="#1C1917" />
          {/* Print Bed & Part */}
          <rect x="82" y="88" width="66" height="6" fill="#2F4838" />
          <rect x="102" y="72" width="26" height="16" rx="2" fill="#3D5C48" />
          {/* Firmware badge */}
          <rect x="184" y="34" width="76" height="48" rx="4" fill="#F9F7F2" stroke="#2F4838" strokeWidth="1.5" />
          <text x="192" y="52" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#2F4838">
            MARLIN FW
          </text>
          <text x="192" y="64" fontSize="7.5" fontFamily="monospace" fill="#44403C">
            X/Y/Z: 0.1mm
          </text>
          <text x="192" y="74" fontSize="7.5" fontFamily="monospace" fill="#C89B3C">
            RAMPS 1.4
          </text>
        </svg>
      )}

      {type === "water-kit" && (
        <svg viewBox="0 0 280 120" className="w-full h-full relative z-0 p-2">
          {/* Bio-char column */}
          <rect x="40" y="20" width="38" height="82" rx="4" fill="#F9F7F2" stroke="#2F4838" strokeWidth="2" />
          <rect x="43" y="34" width="32" height="18" fill="#C89B3C" opacity="0.5" />
          <rect x="43" y="52" width="32" height="22" fill="#1C1917" opacity="0.85" />
          <rect x="43" y="74" width="32" height="18" fill="#E6ECE8" />
          <text x="84" y="45" fontSize="7.5" fontFamily="monospace" fill="#44403C">
            SAND
          </text>
          <text x="84" y="65" fontSize="7.5" fontFamily="monospace" fill="#1C1917">
            BIO-CHAR
          </text>
          <text x="84" y="85" fontSize="7.5" fontFamily="monospace" fill="#2F4838">
            GRAVEL
          </text>
          {/* IMRaD Paper + Stats */}
          <rect x="145" y="22" width="110" height="80" rx="4" fill="#F9F7F2" stroke="#1C1917" strokeWidth="1.5" />
          <text x="155" y="38" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#2F4838">
            IMRaD PAPER (n=15)
          </text>
          <rect x="160" y="52" width="22" height="36" fill="#C89B3C" />
          <rect x="192" y="70" width="22" height="18" fill="#2F4838" />
          <text x="156" y="96" fontSize="7" fontFamily="monospace" fill="#44403C">
            PRE    POST (-78%)
          </text>
        </svg>
      )}
    </div>
  );
}
