import type { Metadata } from "next";
import { Martel, Mukta } from "next/font/google";
import { restaurant } from "@/lib/restaurant";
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
  title: restaurant.name,
  description: `${restaurant.name} in Nilkantha, offering dine-in, drive-through, and delivery.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${martel.variable} ${mukta.variable}`}>
      <body className="bg-cream font-body text-espresso">{children}</body>
    </html>
  );
}