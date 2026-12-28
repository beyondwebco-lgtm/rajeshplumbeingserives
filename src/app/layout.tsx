import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { StructuredData } from "@/components/StructuredData";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { hasValidSiteUrl, siteConfig } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const metadataBase = hasValidSiteUrl()
  ? new URL(siteConfig.siteUrl)
  : undefined;

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${siteConfig.businessName} | Local Plumber in Hyderabad`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description:
    "Rajesh Plumbing Services in Kalapuram Basti, Hyderabad offers practical residential and commercial plumbing solutions including pipe leakage repair, drain cleaning, bathroom and kitchen plumbing.",
  keywords: siteConfig.keywords,
  alternates: hasValidSiteUrl()
    ? { canonical: "/" }
    : undefined,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.businessName,
    title: `${siteConfig.businessName} | Reliable Plumbing Solutions in Hyderabad`,
    description:
      "From leaking pipes and blocked drains to bathroom fittings and plumbing installations in Hyderabad. Located in Kalapuram Basti, 500049.",
    images: hasValidSiteUrl()
      ? [
          {
            url: "/images/hero-kitchen-sink.webp",
            width: 1600,
            height: 900,
            alt: "Rajesh Plumbing Services — Plumbing technician repairing a modern kitchen sink",
          },
        ]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.businessName} | Local Plumber in Hyderabad`,
    description:
      "Practical plumbing repair, installation and maintenance solutions for homes and businesses in Hyderabad.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#082B50",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[#0B2239]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#082B50] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <StructuredData />
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </MotionProvider>
      </body>
    </html>
  );
}
