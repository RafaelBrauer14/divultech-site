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

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Planos />
        <Diferenciais />
        <Metodo />
        <Servicos />
        <Confianca />
        <QuemSomos />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
      <StickyWhatsApp />
      <FunnelTracker />
    </>
  );
}
