import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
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

const siteUrl = "https://www.divultech.com.br";
const title = "Divultech — Marketing Estratégico para Pequenos Negócios";
const description =
  "A Divultech organiza a comunicação, fortalece a presença digital e cria estratégias sob medida para pequenos negócios crescerem. Agende um diagnóstico gratuito.";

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
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Divultech — Marketing Estratégico para Pequenos Negócios",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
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
  "@type": "ProfessionalService",
  name: "Divultech",
  alternateName: "Divultech Publicidade e Propaganda",
  description,
  url: siteUrl,
  image: `${siteUrl}/og-image.png`,
  priceRange: "$$",
  areaServed: "BR",
  sameAs: ["https://instagram.com/divultech_"],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Marketing Estratégico" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gestão de Redes Sociais" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Design" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Consultoria" } },
  ],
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
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
