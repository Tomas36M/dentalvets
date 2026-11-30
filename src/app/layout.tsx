import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./visible-text.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { landingContent } from "@/data/landing-content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

const SITE = "https://dentalvets.com.co";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "DentalVets - Limpieza Dental para Perros y Gatos sin Anestesia | Bogotá",
    template: "%s | DentalVets Bogotá",
  },
  description: "Profilaxis dental profesional para perros y gatos sin anestesia en Bogotá. Atención veterinaria a domicilio con ultrasonido. Cuidado dental canino y felino especializado.",
  applicationName: "DentalVets",
  authors: [{ name: "DentalVets" }],
  creator: "DentalVets",
  publisher: "DentalVets",
  category: "Veterinaria",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: "DentalVets",
    title: "DentalVets - Limpieza Dental para Perros y Gatos sin Anestesia en Bogotá",
    description: "Profilaxis dental profesional para perros y gatos sin anestesia. Atención veterinaria a domicilio en Bogotá con tecnología de ultrasonido.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DentalVets - Limpieza Dental para Mascotas sin Anestesia",
    description: "Profilaxis dental profesional para perros y gatos sin anestesia en Bogotá. Atención a domicilio.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "VeterinaryCare",
      "@id": `${SITE}/#negocio`,
      name: "DentalVets",
      description: "Limpieza dental (profilaxis) para perros y gatos sin anestesia general, con ultrasonido y a domicilio en Bogotá.",
      url: SITE,
      logo: `${SITE}/icon-512x512.png`,
      image: `${SITE}/opengraph-image`,
      telephone: "+573150340084",
      email: "dental.vetsco@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bogotá",
        addressRegion: "Bogotá D.C.",
        addressCountry: "CO",
      },
      geo: { "@type": "GeoCoordinates", latitude: 4.710989, longitude: -74.072092 },
      areaServed: { "@type": "City", name: "Bogotá" },
      priceRange: "$80.000 - $160.000",
      currenciesAccepted: "COP",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "08:00",
          closes: "18:00",
        },
      ],
      sameAs: [
        "https://www.instagram.com/dental.vets/",
        "https://www.facebook.com/profile.php?id=61563836805202",
        "https://www.tiktok.com/@dentalvets4",
      ],
      knowsAbout: [
        "Limpieza dental para perros",
        "Limpieza dental para gatos",
        "Profilaxis dental sin anestesia",
        "Ultrasonido dental veterinario",
        "Higiene bucal de mascotas",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Paquetes de limpieza dental a domicilio",
        itemListElement: landingContent.pricing.items.map((p) => ({
          "@type": "Offer",
          name: `Paquete ${p.title}`,
          description: `${p.description}: ${p.features.join(", ")}.`,
          price: p.price.replace(/[$.]/g, ""),
          priceCurrency: "COP",
          itemOffered: {
            "@type": "Service",
            name: `Limpieza dental sin anestesia - ${p.title}`,
            serviceType: "Profilaxis dental veterinaria",
            areaServed: { "@type": "City", name: "Bogotá" },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#sitio`,
      url: SITE,
      name: "DentalVets",
      inLanguage: "es-CO",
      publisher: { "@id": `${SITE}/#negocio` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO">
      <head>
        <meta name="theme-color" content="#6d9293" />
        <meta name="geo.region" content="CO-DC" />
        <meta name="geo.placename" content="Bogotá" />
        <meta name="geo.position" content="4.710989;-74.072092" />
        <meta name="ICBM" content="4.710989, -74.072092" />
        {/* Preconnect to third-party origins */}
        <link rel="preconnect" href="https://www.instagram.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://static.cdninstagram.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://instagram.fbog4-1.fna.fbcdn.net" />
        <link rel="dns-prefetch" href="https://instagram.fbog4-2.fna.fbcdn.net" />
        <link rel="dns-prefetch" href="https://instagram.fbog4-3.fna.fbcdn.net" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
