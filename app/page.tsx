import type { Metadata } from "next";
import { publicContent } from "@/lib/content-store";
import { instagramLink } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { QuemSomos } from "@/components/quem-somos";
import { Diferenciais } from "@/components/diferenciais";
import { Metodo } from "@/components/metodo";
import { Servicos } from "@/components/servicos";
import { Planos } from "@/components/planos";
import { FAQ } from "@/components/faq";
import { CTAFinal } from "@/components/cta-final";
import { Footer } from "@/components/footer";
import { Confianca } from "@/components/confianca";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { FunnelTracker } from "@/components/funnel-tracker";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await publicContent();
  const title = content["seo.titulo"];
  const description = content["seo.descricao"];
  const images = [{ url: "/og.webp", width: 1200, height: 630, alt: content["marca.nome"] }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    openGraph: { type: "website", locale: "pt_BR", url: siteUrl, siteName: content["marca.nome"], title, description, images },
    twitter: { card: "summary_large_image", title, description, images: ["/og.webp"] },
  };
}

export default async function Home() {
  const content = await publicContent();
  const business = {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${siteUrl}/#business`,
    name: content["marca.nome"],
    alternateName: `${content["marca.nome"]} ${content["marca.descritor"]}`,
    description: content["seo.descricao"],
    url: siteUrl,
    image: `${siteUrl}/og.webp`,
    telephone: `+${content["contato.whatsapp"]}`,
    priceRange: content["planos.texto7"],
    address: { "@type": "PostalAddress", addressLocality: "Guarulhos", addressRegion: "SP", addressCountry: "BR" },
    sameAs: [instagramLink(content)],
  };
  return (
    <>
      <Nav content={content} />
      <main>
        <Hero content={content} />
        <Planos content={content} />
        <Diferenciais content={content} />
        <Metodo content={content} />
        <Servicos content={content} />
        <Confianca content={content} />
        <QuemSomos content={content} />
        <FAQ content={content} />
        <CTAFinal content={content} />
      </main>
      <Footer content={content} />
      <StickyWhatsApp content={content} />
      <FunnelTracker />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
