import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";

/* Breakdance: dodati Archivo i Inter u Global Fonts → Google Fonts */

/* latin-ext pokriva č ć š đ ž
   variable: "--font-heading" / "--font-body" — direktno ime CSS var-a
   (ne treba posredna --font-archivo mapa u globals.css) */
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

/* ── Root metadata ─────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "Grbić d.o.o. — Najam Autodizalice Dubrovnik | do 100t",
    template: "%s | Grbić d.o.o. Dubrovnik",
  },
  description:
    "Najam autodizalice do 100 tona s operaterom u Dubrovniku i okolici. Dizanje plovila, prijevoz teškog tereta, montaža konstrukcija. Bonitet A+. Od 2007. godine.",
  keywords: [
    "najam autodizalice Dubrovnik",
    "autodizalica Dubrovnik",
    "dizanje broda Dubrovnik",
    "prijevoz teškog tereta Dubrovnik",
    "dizalica Dubrovnik",
    "dizanje jedrilice Dubrovnik",
    "Grbić dizalica",
    "dubrovnikdizalica",
  ],
  openGraph: {
    type: "website",
    locale: "hr_HR",
    siteName: "Grbić d.o.o. — Dubrovnik Dizalica",
    title: "Grbić d.o.o. — Najam Autodizalice Dubrovnik",
    description:
      "Najam autodizalice do 100 tona u Dubrovniku. Bonitet A+. Od 2007. Dizanje plovila, prijevoz tereta.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://dubrovnikdizalica.com",
  },
};

/* ── JSON-LD strukturirani podaci (LocalBusiness) ─────────── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Grbić d.o.o.",
  description:
    "Najam autodizalice do 100 tona, prijevoz teškog tereta i dizanje plovila u Dubrovniku",
  url: "https://dubrovnikdizalica.com",
  telephone: "+385989530050",
  email: "grbicdizalica@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Međine 28",
    addressLocality: "Mlini",
    postalCode: "20207",
    addressCountry: "HR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 42.6367,
    longitude: 18.1108,
  },
  openingHours: ["Mo-Fr 07:00-18:00", "Sa 08:00-14:00"],
  priceRange: "$$",
  areaServed: "Dubrovnik i okolica",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${archivo.variable} ${inter.variable} h-full`}
    >
      {/*
        Breakdance: body → font-family Inter, background #F0F2F5, color #1A2530
        Naslovi → font-family Archivo (postaviti u Typography presets)
      */}
      <body className="min-h-full flex flex-col">
        {/* JSON-LD strukturirani podaci za Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        {children}
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
