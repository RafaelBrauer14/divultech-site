import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { siteUrl } from "@/lib/site";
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
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Divultech",
    title,
    description,
    images: [
      {
      url: "/og.webp",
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
    images: ["/og.webp"],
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
      </body>
    </html>
  );
}
