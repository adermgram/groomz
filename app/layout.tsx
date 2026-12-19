import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fragment_Mono, Hanken_Grotesk } from "next/font/google";
import { siteUrl } from "../lib/site";
import "./globals.css";
import "./app.css";

// Fonts are downloaded at build time and served from our own domain (no requests to Google from visitors).
const fontDisplay = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-display", display: "swap" });
const fontBody = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const fontMono = Fragment_Mono({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-mono", display: "swap" });

const SITE = siteUrl(); // always the real domain (never a *.vercel.app address) in canonical/OG/JSON-LD
const TITLE = "GROOMS | Afro & Textured-Hair Barbershop in Berlin";
const DESC =
  "GROOMS is a Berlin barbershop specialising in afro and textured hair: fades, lineups, braids, locs and cornrows, backed by real hair-care knowledge. Book online.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/" },
  icons: { icon: "/assets/favicon.png", apple: "/assets/favicon.png" },
  openGraph: {
    type: "website",
    siteName: "GROOMS",
    title: TITLE,
    description: DESC,
    url: SITE,
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/assets/og-image.png"] },
};

export const viewport: Viewport = { themeColor: "#060608", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HairSalon",
      "@id": `${SITE}/#business`,
      name: "GROOMS",
      description: DESC,
      url: SITE,
      image: `${SITE}/assets/og-image.png`,
      logo: `${SITE}/assets/logo.jpg`,
      areaServed: { "@type": "City", name: "Berlin" },
      address: { "@type": "PostalAddress", addressLocality: "Berlin", addressCountry: "DE" },
      sameAs: ["https://www.instagram.com/groomz.men/"],
      potentialAction: { "@type": "ReserveAction", target: `${SITE}/book` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('grooms-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
