import { MessageCircle } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";
import { WhatsAppLink } from "./whatsapp-link";

export function CTAFinal() {
  return (
    <section id="contato" className="section-alt relative overflow-hidden py-28 md:py-40">
      <SectionBackdrop
        src="/backgrounds/cta-entrepreneur.webp"
        position="right center"
        opacity="medium"
        shade="center"
      />
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-8">
        <Reveal>
          <span className="eyebrow justify-center">Vamos conversar</span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mb-8 mt-6 font-display text-4xl leading-[1.1] tracking-tight text-white md:text-6xl">
            Vamos organizar a vitrine digital do seu negócio?
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mb-10 max-w-xl text-lg text-neutral-400">
            Em uma conversa de até 30 minutos, Rafael entende o seu momento,
            apresenta a Sprint Vitrine Local e explica o que faz sentido para o
            seu negócio — sem pressão e sem promessa vazia.
          </p>
        </Reveal>
        <Reveal delay={280}>
          <WhatsAppLink
            source="cta_final"
            className="btn-primary btn-lg"
          >
            <MessageCircle size={18} /> Agendar Diagnóstico
          </WhatsAppLink>
        </Reveal>
      </div>
    </section>
  );
}
