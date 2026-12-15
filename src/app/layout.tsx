import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Instrument_Serif,
  Architects_Daughter,
  Press_Start_2P,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LeftMarginSidebar } from "@/components/layout/LeftMarginSidebar";
import { RightMarginSidebar } from "@/components/layout/RightMarginSidebar";
import { SdlcCycleWidget } from "@/components/sidebar/SdlcCycleWidget";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SITE_CONFIG } from "@/lib/utils";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const architectsDaughter = Architects_Daughter({
  subsets: ["latin"],
  variable: "--font-architects-daughter",
  weight: ["400"],
  display: "swap",
});

const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  variable: "--font-press-start",
  weight: ["400"],
  display: "swap",
});

const siteDescription =
  "Smit Chavan — Full Stack Developer and Computer Science Engineering (AI & ML) graduate in Mumbai, India. Builds web applications, backend systems, and practical digital products.";

export const metadata: Metadata = {
  ...(SITE_CONFIG.siteUrl
    ? { metadataBase: new URL(SITE_CONFIG.siteUrl) }
    : {}),
  title: {
    default: "smit chavan — full stack developer",
    template: "%s · smit chavan",
  },
  description: siteDescription,
  keywords: [
    "Smit Chavan",
    "Full Stack Developer",
    "Software Engineer",
    "Mumbai",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "AI & ML Graduate",
  ],
  authors: [{ name: "Smit Chavan" }],
  creator: "Smit Chavan",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "smit chavan — full stack developer",
    description: siteDescription,
    siteName: "smit chavan",
  },
  twitter: {
    card: "summary_large_image",
    title: "smit chavan — full stack developer",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Smit Chavan",
    jobTitle: "Full Stack Developer",
    description: siteDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "VIVA Institute of Technology, Virar",
    },
    knowsAbout: [
      "Full Stack Development",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "Artificial Intelligence",
      "Machine Learning",
    ],
    ...(SITE_CONFIG.siteUrl ? { url: SITE_CONFIG.siteUrl } : {}),
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${architectsDaughter.variable} ${pressStart2P.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Apply the saved theme before first paint to avoid a light flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScroll />
        <CustomCursor />
        <div className="page">
          <Navbar />
          <LeftMarginSidebar />
          <RightMarginSidebar />
          <main id="top">{children}</main>
          <aside
            aria-label="SDLC cycle diagram"
            className="hidden justify-center border-t border-dashed border-[var(--line)] px-[var(--pad)] py-6 sm:flex xl:hidden"
          >
            <div className="w-[224px]">
              <SdlcCycleWidget />
            </div>
          </aside>
          <Footer />
        </div>
      </body>
    </html>
  );
}
