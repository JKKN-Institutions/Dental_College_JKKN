import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./fonts/poppins-now.css";
import "./globals.css";
import { ClientLayoutWrapper } from "@/components/ClientLayoutWrapper";
import { MetaPixel } from "@/components/MetaPixel";
import { GAPageTracker } from "@/components/GAPageTracker";
import { ConversionTracking } from "@/components/analytics/ConversionTracking";
import { GoogleAnalytics } from "@next/third-parties/google";

// ANALYTICS_OFF=1 at build time is for a LOCAL test build only (the 2026-11-03 phone test of the
// Call / WhatsApp gate ran `next start` on the office Wi-Fi). Vercel never sets it.
const IS_PRODUCTION_BUILD =
  process.env.NODE_ENV === "production" && process.env.ANALYTICS_OFF !== "1";

// Second in line behind "Poppins Now" (app/fonts/poppins-now.css), which carries the latin letters
// inside the stylesheet. This one is only for the letters that file does not have, so no preload.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: false,
});
const fontFamily = `"Poppins Now", ${poppins.style.fontFamily}`;

// Runs before the first paint: without it the browser draws one frame in the stand-in font even
// though the font is already in the stylesheet, and the page jumps when it swaps.
const READY_FONT = `document.fonts&&["400","500","600","700"].forEach(function(w){document.fonts.load(w+' 1em "Poppins Now"')})`;

export const metadata: Metadata = {
  metadataBase: new URL('https://dental.jkkn.ac.in'),
  title: {
    default: "JKKN Dental College & Hospital | NDC Approved",
    template: "%s | JKKN Dental College"
  },
  description: "JKKN Dental College & Hospital, Komarapalayam — NDC approved, NAAC A accredited. BDS & MDS programs with 200+ chair hospital training. Since 1987.",
  keywords: "JKKN Dental College, AI dental campus, dental college Tamil Nadu, BDS course, MDS specializations, AI in dentistry, ChatGPT dental education, NDC approved dental college, NAAC accredited, digital dentistry, CAD/CAM dentistry, Komarapalayam dental college",
  authors: [{ name: "JKKN Dental College Editorial Team" }],
  // NOTE: do NOT put `alternates.canonical` here. Next.js metadata is inherited
  // by every child route, so an absolute canonical in the root layout made all
  // 124 routes that don't override it emit <link rel="canonical" href=".../">
  // — i.e. every one of them told Google it was a duplicate of the homepage.
  // Each route now declares its own self-referencing canonical; the homepage's
  // lives in app/page.tsx. `languages` was removed with it: it emitted no
  // hreflang in the rendered output (verified across all 169 prerendered pages)
  // and this is a single-language site.
  icons: {
    icon: "/images/dental-logo.png",
    apple: "/images/dental-logo.png",
  },
  // iPhone Safari turns any phone number in plain text into a dial link of its own, which skipped
  // the Call / WhatsApp form gate (user's choice 2026-11-04: those taps must also go form -> dialer).
  // Off here; EnquiryModal's plain-number tap listener takes those taps instead.
  formatDetection: { telephone: false },
  openGraph: {
    title: "JKKN Dental College & Hospital | NDC Approved",
    description: "JKKN Dental College & Hospital, Komarapalayam — NDC approved, NAAC A accredited. BDS & MDS programs with 200+ chair hospital training. Since 1987.",
    url: "https://dental.jkkn.ac.in/",
    siteName: "JKKN Dental College & Hospital",
    images: [
      {
        url: "/images/og-jkkn-dental-clinical-training.jpg",
        width: 1200,
        height: 630,
        alt: "JKKN Dental College & Hospital, Komarapalayam - NDC approved, NAAC A Grade"
      }
    ],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "JKKN Dental College & Hospital | NDC Approved",
    description: "JKKN Dental College & Hospital, Komarapalayam — NDC approved, NAAC A accredited. BDS & MDS programs with 200+ chair hospital training. Since 1987.",
    images: ["/images/og-jkkn-dental-clinical-training.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Google verification handled via public/googlee5e5c9d47bc383e1.html
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://supabase.co" />
        {/*
          AI-facing knowledge files. Measured 2026-09-04: NOTHING in this codebase referenced
          them — a grep for "llms" across app/ and components/ returned zero — so the only way
          anything reached /llms.txt was by guessing the conventional path.

          rel="llms" is deliberately NON-standard. rel="alternate" was rejected: this is the
          ROOT layout, so it would declare llms.txt an alternate representation of every page,
          which is false for /contact/ and is a rel Google actively processes. An unknown rel
          is ignored by parsers that do not understand it, so this carries the intent at zero
          risk of being misread.

          This is a signal for link-parsing AI crawlers, NOT a Google indexing fix — Google
          discovers URLs from <a href>, not arbitrary <link> rels. Getting these files known
          to Google needs GSC URL Inspection or a real anchor.
        */}
        <link rel="llms" type="text/plain" href="/llms.txt" title="llms.txt — structured summary for AI systems" />
        <link rel="llms" type="text/plain" href="/llms-full.txt" title="llms-full.txt — full reference for AI systems" />
      </head>
      <body
        className={`${poppins.className} antialiased pt-16 xs:pt-18 sm:pt-20 lg:pt-24 xl:pt-28`}
        style={{ fontFamily }}
        suppressHydrationWarning
      >
        <script dangerouslySetInnerHTML={{ __html: READY_FONT }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-white focus:px-4 focus:py-2 focus:rounded-md focus:shadow-lg focus:text-primary focus:font-semibold focus:outline-none"
        >
          Skip to main content
        </a>
        {/* Analytics load only in a real production build (2026-11-03): a local test - the Call /
            WhatsApp gate phone test included - must not write test taps into the live GA4 property
            or the Meta pixel. Vercel production and preview builds are unaffected. */}
        {IS_PRODUCTION_BUILD && <MetaPixel />}
        <GAPageTracker />
        <ConversionTracking />
        <ClientLayoutWrapper>
          <div id="main-content" tabIndex={-1}>
            {children}
          </div>
        </ClientLayoutWrapper>
      </body>
      {IS_PRODUCTION_BUILD && <GoogleAnalytics gaId="G-RWVNW1RWMG" />}
    </html>
  );
}
