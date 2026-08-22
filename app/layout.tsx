import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { instagramUrl, siteUrl, whatsappNumber } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-mono",
  display: "swap",
});

const title = "Sprint Vitrine Local | Divultech";
const description =
  "Organize o Instagram do seu negócio em até 10 dias úteis com conteúdo, calendário e uma campanha preparada para levar conversas ao WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Divultech",
  },
  description,
  keywords: [
    "marketing estratégico",
    "marketing para pequenos negócios",
    "agência de marketing",
    "gestão de redes sociais",
    "planejamento de conteúdo",
    "Sprint Vitrine Local",
    "marketing em Guarulhos",
    "divultech",
  ],
  authors: [{ name: "Divultech" }],
  creator: "Divultech",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Divultech",
    title,
    description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sprint Vitrine Local da Divultech para pequenos negócios",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": `${siteUrl}/#business`,
  name: "Divultech",
  alternateName: "Divultech Publicidade e Propaganda",
  description,
  url: siteUrl,
  image: `${siteUrl}/og.png`,
  telephone: `+${whatsappNumber}`,
  priceRange: "R$ 497",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Guarulhos",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: [
    {
      "@type": "City",
      name: "Guarulhos",
      containedInPlace: {
        "@type": "State",
        name: "São Paulo",
      },
    },
    { "@type": "Country", name: "Brasil" },
  ],
  sameAs: [instagramUrl],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${whatsappNumber}`,
    contactType: "customer service",
    availableLanguage: "Portuguese",
  },
  makesOffer: {
    "@type": "Offer",
    name: "Sprint Vitrine Local",
    url: `${siteUrl}/#planos`,
    price: "497.00",
    priceCurrency: "BRL",
    itemOffered: {
      "@type": "Service",
      name: "Sprint Vitrine Local",
      serviceType: "Organização de Instagram e planejamento de conteúdo",
      description:
        "Serviço de até 10 dias úteis com diagnóstico, organização do perfil, peças de conteúdo, Stories, calendário e preparação de campanha para WhatsApp.",
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: "Brasil",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-sans">
        {children}
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
