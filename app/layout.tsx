import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Dr. Bridget, ND | Naturopathic Doctor | Hormone, Pregnancy & Metabolic Health",
  description:
    "Science-backed naturopathic medicine that listens to your whole body. Personalized treatments for hormonal imbalances, PCOS, pregnancy, postpartum recovery, thyroid disorders, and metabolic health by Dr. Bridget, ND.",
  keywords: [
    "Dr. Bridget ND",
    "Naturopathic Doctor",
    "Hormone Health Specialist",
    "Pregnancy and Prenatal Care",
    "PCOS Treatment",
    "Metabolic Health",
    "Thyroid Optimization",
    "Functional Medicine California",
  ],
  authors: [{ name: "Dr. Bridget, ND" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
