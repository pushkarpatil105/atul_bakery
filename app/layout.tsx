import type { Metadata } from "next";
import { Baloo_2, Poppins } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const baloo2 = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atul Bakery — House of Freshness",
  description:
    "Discover freshly baked cakes, cookies, bread & pastries at Atul Bakery. Wedding cakes, birthday cakes, photo cakes & more. Made fresh daily with love.",
  keywords: [
    "bakery",
    "cakes",
    "wedding cake",
    "birthday cake",
    "cookies",
    "bread",
    "pastries",
    "Atul Bakery",
    "fresh baked",
    "eggless cake",
  ],
  openGraph: {
    title: "Atul Bakery — House of Freshness",
    description:
      "Freshly baked cakes, cookies & pastries. Order your dream cake today!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${baloo2.variable} ${poppins.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
