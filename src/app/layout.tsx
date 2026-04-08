import type { Metadata, Viewport } from "next";
import { inter, notoArabic } from "@/lib/fonts";
import { BUSINESS } from "@/lib/constants";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PhoneBanner from "@/components/PhoneBanner";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS.name} — Cell Phone Repair & Accessories | Bronx, NY`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: `Expert cell phone repair, bill payments, phone accessories, and gifts at ${BUSINESS.address.full}. Call ${BUSINESS.phone}. Walk-ins welcome.`,
  keywords: [
    "cell phone repair Bronx",
    "phone repair near me",
    "bill payment Bronx",
    "phone accessories Bronx NY",
    "electronics store Bronx",
    "screen repair Bronx",
    "City Phone Bronx",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — Cell Phone Repair & Accessories | Bronx, NY`,
    description: `Expert cell phone repair, bill payments, phone accessories, and gifts in the Bronx. Call ${BUSINESS.phone}.`,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1B2D5B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoArabic.variable} h-full`}
    >
      <body className="min-h-full antialiased">
        <a href="#main" className="skip-to-content">
          Skip to content
        </a>
        <JsonLd />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <PhoneBanner />
      </body>
    </html>
  );
}
