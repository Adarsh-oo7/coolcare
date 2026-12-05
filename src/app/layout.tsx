import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { BUSINESS_CONFIG } from "@/config/business";
import { buildHvacBusinessSchema, buildWebSiteSchema } from "@/lib/schema";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingCtaBar } from "@/components/FloatingCtaBar";

export const viewport: Viewport = {
  themeColor: "#0A4DA3",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_CONFIG.siteUrl),
  applicationName: BUSINESS_CONFIG.brandName,
  authors: [{ name: BUSINESS_CONFIG.legalName }],
  creator: BUSINESS_CONFIG.legalName,
  publisher: BUSINESS_CONFIG.legalName,
  category: "Home Services & HVAC Repair",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Sreekariyam, Thiruvananthapuram, Kerala",
    "geo.position": "8.5476;76.9158",
    ICBM: "8.5476, 76.9158",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48 32x32 16x16", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-144x144.png", sizes: "144x144", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-384x384.png", sizes: "384x384", type: "image/png" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon-576x576.png", sizes: "576x576", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  verification: {
    google: "SOmz2huH3ojR2HhuoJAKezvQ4u9G8_XiwOCffTSQMPQ",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_CONFIG.brandName,
    images: [
      {
        url: "/images/cool-care-og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Cool Care Service & Maintenance – AC Repair & Service in Thiruvananthapuram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/cool-care-og-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hvacSchema = buildHvacBusinessSchema();
  const websiteSchema = buildWebSiteSchema();

  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#EAF4FF] text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#FF9B37] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08244D]"
        >
          Skip to main content
        </a>

        {/* Global Structured Data: HVACBusiness & WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hvacSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* Optional GA4 Tracking (auto-activates when NEXT_PUBLIC_GA_MEASUREMENT_ID is set) */}
        {BUSINESS_CONFIG.gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${BUSINESS_CONFIG.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(BUSINESS_CONFIG.gaMeasurementId)}, { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}

        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingCtaBar />
      </body>
    </html>
  );
}
