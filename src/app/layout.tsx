import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/smooth-scroll";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flowerist.example"),
  title: "Flowerist — Fresh Flowers, Thoughtfully Arranged",
  description:
    "Premium bouquets for birthdays, weddings, anniversaries, grand openings, and everyday moments. Handcrafted daily with fresh, local blooms. Same-day delivery.",
  keywords: [
    "flower shop",
    "bouquets",
    "florist",
    "wedding flowers",
    "same-day flower delivery",
  ],
  openGraph: {
    title: "Flowerist — Fresh Flowers, Thoughtfully Arranged",
    description:
      "Premium handcrafted bouquets for every occasion. Same-day delivery.",
    type: "website",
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
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-foreground">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
