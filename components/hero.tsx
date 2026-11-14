import type { SiteContent } from "@/lib/content";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";
import { whatsappLink } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

export function Hero({ content }: { content: SiteContent }) {
  return (
    <section id="top" className="relative overflow-hidden pb-28 pt-40 md:pb-40 md:pt-52">
      <SectionBackdrop
        src="/backgrounds/hero-strategy.webp"
        position="right center"
        opacity="medium"
        shade="left"
        priority
      />
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <div className="grid items-center gap-16 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <span className="eyebrow">{content["hero.texto1"]}</span>
              <p className="mt-3 text-sm font-medium text-brand-green">{content["marca.slogan"]}</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-[2.5rem] leading-[1.08] tracking-tight text-white sm:text-6xl md:text-6xl">{content["hero.texto2"]}</h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-400">{content["hero.texto3"]}</p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <WhatsAppLink href={whatsappLink(content)} source="hero" className="btn-primary">
                  {content["contato.botao"]} <ArrowUpRight size={16} />
                </WhatsAppLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="relative mx-auto aspect-[4/5] max-w-sm">
              <div className="absolute inset-0 rounded-full border border-brand-green/[0.18]">
                <div className="absolute inset-[14%] rounded-full border border-white/[0.06]" />
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 25deg, rgba(0,240,82,0.35), transparent 30%)",
                  }}
                  aria-hidden="true"
                />
              </div>

              <div className="absolute inset-[8%] flex flex-col justify-center rounded-[20px] border border-white/[0.09] bg-black/35 p-7 backdrop-blur-md">
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-green">{content["hero.texto4"]}</div>
                <div className="space-y-3 text-sm text-neutral-200">
                  {[
                    content["hero.item1"],
                    content["hero.item2"],
                    content["hero.item3"],
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-white/[0.04] px-4 py-3"
                    >
                      <Check size={15} className="shrink-0 text-brand-green" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-400">
                  {content["hero.texto5"]}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
