import type { SiteContent } from "@/lib/content";
import { MessageCircle } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";
import { whatsappLink } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

export function CTAFinal({ content }: { content: SiteContent }) {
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
          <span className="eyebrow justify-center">{content["cta_final.texto1"]}</span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mb-8 mt-6 font-display text-4xl leading-[1.1] tracking-tight text-white md:text-6xl">{content["cta_final.texto2"]}</h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mb-10 max-w-xl text-lg text-neutral-400">{content["cta_final.texto3"]}</p>
        </Reveal>
        <Reveal delay={280}>
          <WhatsAppLink
            href={whatsappLink(content)} source="cta_final"
            className="btn-primary btn-lg"
          >
            <MessageCircle size={18} /> {content["contato.botao"]}
          </WhatsAppLink>
        </Reveal>
      </div>
    </section>
  );
}
