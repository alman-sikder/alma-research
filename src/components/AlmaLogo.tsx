import React from "react";

interface AlmaLogoProps {
  className?: string;
  size?: number;
}

export function AlmaLogo({ className = "", size = 36 }: AlmaLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ALMA Research Logo"
    >
      {/* Outer Magnifying / Compass Ring */}
      <circle
        cx="21"
        cy="21"
        r="14.5"
        stroke="#2F4838"
        strokeWidth="2.5"
        fill="#F9F7F2"
      />
      {/* Subtle Inner Compass Ticks */}
      <path
        d="M21 6.5V9.5M21 32.5V35.5M6.5 21H9.5M32.5 21H35.5"
        stroke="#C89B3C"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Magnifying Glass Handle */}
      <path
        d="M31.8 31.8L41.5 41.5"
        stroke="#1C1917"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Minimalist Leaf / Compass Needle */}
      <path
        d="M21 12.5C25.2 15.2 26.8 19.6 24.5 24.5C22.4 26.2 18.8 25.8 16.8 23.2C14.8 20.6 16.4 15.4 21 12.5Z"
        fill="#2F4838"
        fillOpacity="0.14"
        stroke="#2F4838"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Circuit / Node Stem */}
      <path
        d="M21 14.5V27.5"
        stroke="#2F4838"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="21" cy="21" r="2.6" fill="#C89B3C" stroke="#1C1917" strokeWidth="1.2" />
      <circle cx="25.5" cy="17.5" r="1.5" fill="#C89B3C" />
    </svg>
  );
}
