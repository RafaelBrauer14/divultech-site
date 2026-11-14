import type { SiteContent } from "@/lib/content";
import { Check } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";
import { whatsappLink } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

export function Planos({ content }: { content: SiteContent }) {
  const sprintFeatures = [
    content["planos.item1"],
    content["planos.item2"],
    content["planos.item3"],
    content["planos.item4"],
    content["planos.item5"],
    content["planos.item6"],
    content["planos.item7"],
    content["planos.item8"],
    content["planos.item9"],
  ];
  return (
    <section id="planos" className="section section-alt">
      <SectionBackdrop
        src="/backgrounds/plans-growth.webp"
        position="center"
        shade="center"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">{content["planos.texto1"]}</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-5 mt-6 max-w-2xl font-display text-3xl tracking-tight text-white md:text-4xl">{content["planos.texto2"]}</h2>
          <p className="mb-14 max-w-2xl text-lg leading-relaxed text-neutral-400">{content["planos.texto3"]}</p>
        </Reveal>

        <div className="mx-auto max-w-4xl">
          <Reveal delay={100}>
            <div className="plan-card plan-featured gap-8 md:grid md:grid-cols-[1.25fr_0.75fr] md:p-10">
              <div>
                <div className="mb-5 font-mono text-[10px] uppercase tracking-[0.15em] text-brand-green">{content["planos.texto4"]}</div>
                <h3 className="mb-5 font-display text-2xl text-white">{content["planos.texto5"]}</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {sprintFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300"
                    >
                      <Check size={15} className="mt-0.5 shrink-0 text-brand-green" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col justify-center border-t border-white/[0.08] pt-8 md:mt-0 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-400">{content["planos.texto6"]}</div>
                <div className="mt-4 font-display text-4xl text-white">{content["planos.texto7"]}</div>
                <div className="mt-1 text-sm text-neutral-400">{content["planos.texto8"]}</div>
                <div className="my-4 flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-neutral-400">
                  <span className="h-px flex-1 bg-white/[0.08]" /> ou
                  <span className="h-px flex-1 bg-white/[0.08]" />
                </div>
                <div className="font-display text-2xl text-white">{content["planos.texto9"]}</div>
                <p className="mb-6 mt-5 text-xs leading-relaxed text-neutral-400">{content["planos.texto10"]}</p>
                <WhatsAppLink
                  href={whatsappLink(content)} source="sprint_offer"
                  className="btn-primary w-full justify-center"
                >
                  {content["contato.botao"]}
                </WhatsAppLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
