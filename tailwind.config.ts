import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F9F7F2",
        "cream-dark": "#EFECE4",
        charcoal: "#1C1917",
        "charcoal-light": "#44403C",
        sage: "#2F4838",
        "sage-light": "#3D5C48",
        "sage-muted": "#E6ECE8",
        gold: "#C89B3C",
        "gold-light": "#F5ECD7",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
