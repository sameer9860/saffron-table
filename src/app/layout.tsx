import type { Metadata } from "next";
import { Martel, Mukta } from "next/font/google";
import "./globals.css";

const martel = Martel({
  subsets: ["latin", "devanagari"],
  weight: ["400", "800"],
  variable: "--font-martel",
});

const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["400", "600"],
  variable: "--font-mukta",
});

export const metadata: Metadata = {
  title: "The Saffron Table",
  description: "Demo restaurant website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${martel.variable} ${mukta.variable}`}>
      <body className="bg-cream font-body text-espresso">{children}</body>
    </html>
  );
}