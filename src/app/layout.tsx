import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { FloatingPillNav } from "@/components/layout/FloatingPillNav";
import { Footer } from "@/components/layout/Footer";
import { CursorEffects } from "@/components/layout/CursorEffects";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SiteBackground } from "@/components/layout/SiteBackground";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SITE, SOCIAL_LINKS } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.name} | ${SITE.subtitle} en Buceo, Montevideo`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Peluquería, color, peinados, maquillaje, tratamientos capilares, manicura, podología (M.S.P.), cejas, pestañas, faciales, corporales y depilación en Buceo, Montevideo. Agendá por WhatsApp.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_UY",
    url: SITE.domain,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.subtitle} en Buceo, Montevideo`,
    description:
      "Vení a crear tu estilo con nosotros. Consultá servicios, precios en pesos uruguayos y agendá tu turno en línea o por WhatsApp.",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/gallery-color.jpg`,
        width: 1200,
        height: 800,
        alt: "Corte de precisión en Maira Estilista, Buceo, Montevideo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.subtitle}`,
    description:
      "Belleza integral en Buceo, Montevideo. Peluquería, color, uñas, podología, faciales y depilación.",
    images: [`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/gallery-color.jpg`],
  },
};

const hairSalonJsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: SITE.name,
  description:
    "Estética Integral Unisex en Buceo, Montevideo: peluquería, coloración, tratamientos capilares, manicura, podología avalada por M.S.P., cejas, pestañas, faciales, corporales y depilación.",
  url: SITE.domain,
  telephone: "+59824873619",
  email: SITE.email,
  priceRange: "$$",
  paymentAccepted: "Efectivo, Transferencia bancaria, Mercado Pago",
  currenciesAccepted: "UYU",
  availableLanguage: ["es", "en", "pt"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Andrés Aguiar 1722 bis",
    addressLocality: "Montevideo",
    addressRegion: "Montevideo",
    addressCountry: "UY",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Monday",
      opens: "10:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Tuesday",
      opens: "15:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  sameAs: SOCIAL_LINKS.map((s) => s.href),
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Wi-Fi gratis",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Ambiente climatizado",
      value: true,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-UY" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hairSalonJsonLd) }}
        />
        <LenisProvider>
          <ScrollProgress />
          <SiteBackground />
          <div className="relative z-10">
            <FloatingPillNav />
            <main>{children}</main>
            <Footer />
            <WhatsAppFloat />
          </div>
          <CursorEffects />
        </LenisProvider>
      </body>
    </html>
  );
}
