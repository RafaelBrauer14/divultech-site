import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";
import { WhatsAppLink } from "./whatsapp-link";

export function Hero() {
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
              <span className="eyebrow">Presença digital com direção</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-[2.5rem] leading-[1.08] tracking-tight text-white sm:text-6xl md:text-6xl">
                Seu Instagram pode ser mais claro, profissional e preparado para
                gerar conversas no WhatsApp.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-400">
                Organize o perfil, comunique melhor o valor do seu negócio e dê ao
                cliente um próximo passo simples — sem fórmulas prontas ou promessas
                de vendas.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <WhatsAppLink source="hero" className="btn-primary">
                  Agendar Diagnóstico <ArrowUpRight size={16} />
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
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-green">
                  O que vamos organizar
                </div>
                <div className="space-y-3 text-sm text-neutral-200">
                  {[
                    "Clareza no posicionamento",
                    "Perfil organizado",
                    "Próximos passos definidos",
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
                  Diagnóstico direto e personalizado
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
