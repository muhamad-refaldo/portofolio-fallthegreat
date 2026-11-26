import type { Metadata } from "next";
import { Caveat, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhamad Refaldo — Portofolio Kirigami",
  description:
    "Portofolio bilingual Muhamad Refaldo: perjalanan dari akuntansi dan logistik ke pengembangan webfrontend.",
  openGraph: {
    title: "Muhamad Refaldo — Portofolio Kirigami",
    description: "Hand-drawn paper-craft portfolio with 3D projects and certificates.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" suppressHydrationWarning className={`${fraunces.variable} ${caveat.variable} ${jakarta.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
