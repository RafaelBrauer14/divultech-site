import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { QuemSomos } from "@/components/quem-somos";
import { Filosofia } from "@/components/filosofia";
import { Diferenciais } from "@/components/diferenciais";
import { Metodo } from "@/components/metodo";
import { Servicos } from "@/components/servicos";
import { Planos } from "@/components/planos";
import { FAQ } from "@/components/faq";
import { CTAFinal } from "@/components/cta-final";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <QuemSomos />
        <Filosofia />
        <Diferenciais />
        <Metodo />
        <Servicos />
        <Planos />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}
