import { MessageCircle } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

export function CTAFinal() {
  return (
    <section id="contato" className="section-alt relative overflow-hidden py-28 md:py-40">
      <SectionBackdrop src="/backgrounds/small-business-team.png" opacity="medium" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-8">
        <Reveal>
          <span className="eyebrow justify-center">Vamos conversar</span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mb-8 mt-6 font-display text-4xl leading-[1.1] tracking-tight text-white md:text-6xl">
            Sua empresa pronta para crescer começa numa conversa.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mb-10 max-w-xl text-lg text-neutral-400">
            Sem pressão, sem enrolação. Vamos entender o seu negócio e mostrar
            como a Divultech pode ajudar você a crescer.
          </p>
        </Reveal>
        <Reveal delay={280}>
          <a
            href="https://wa.me/5511912467500"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-lg"
          >
            <MessageCircle size={18} /> Agendar Diagnóstico
          </a>
        </Reveal>
      </div>
    </section>
  );
}
