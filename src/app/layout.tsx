import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alma-research.vercel.app"),
  title: "ALMA Research | Visual Research Mentorship by Alman Sikder",
  description:
    "Step-by-step visual research map, low-budget prototyping, ethical AI guide, and 1-on-1 mentorship for Grades 10–12 students targeting US & global university admissions.",
  openGraph: {
    title: "ALMA Research | Turn Curiosity Into Published Research",
    description:
      "Visual research mentorship by Alman Sikder (SJWP Finalist, CERN BL4S, Cambridge & TEIEE Published). Explore 6 methodologies, low-budget guides, and timelines.",
    url: "https://alma-research.vercel.app",
    siteName: "ALMA Research",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ALMA Research | Visual Research Mentorship",
    description:
      "Learn real research methodology, build low-cost prototypes, and publish ethically for US & global admissions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-cream text-charcoal antialiased selection:bg-gold/30 selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}
