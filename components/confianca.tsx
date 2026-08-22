import { MapPin, MessageCircle, UserRound } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";
import { WhatsAppLink } from "./whatsapp-link";

const trustPoints = [
  {
    icon: UserRound,
    title: "Atendimento direto",
    description:
      "Você fala com Rafael, responsável por entender, planejar e acompanhar a entrega.",
  },
  {
    icon: MapPin,
    title: "Guarulhos e região",
    description:
      "Uma parceria próxima, pensada para a realidade dos pequenos negócios locais.",
  },
  {
    icon: MessageCircle,
    title: "Escopo transparente",
    description:
      "Prazo, entregas, revisão e investimento definidos antes de o trabalho começar.",
  },
];

export function Confianca() {
  return (
    <section className="section section-alt" aria-labelledby="confianca-title">
      <SectionBackdrop
        src="/backgrounds/philosophy-growth.webp"
        position="right center"
        shade="left"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Quem cuida do seu projeto</span>
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-6 grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <h2
              id="confianca-title"
              className="font-display text-3xl leading-tight tracking-tight text-white md:text-4xl"
            >
              A Divultech tem nome, contato direto e responsabilidade.
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-neutral-400">
              Nada de depoimentos inventados ou resultados garantidos. Rafael conduz
              cada projeto com conversa direta, entregas bem definidas e acompanhamento
              próximo do início ao fim.
            </p>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-12 grid overflow-hidden rounded-2xl border border-white/[0.12] bg-black/45 backdrop-blur-md md:grid-cols-2">
            <article className="border-b border-white/[0.1] p-6 md:border-b-0 md:border-r md:p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-green">
                Exemplo demonstrativo · Bio
              </div>
              <div className="mt-6 grid gap-3 text-sm">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-neutral-400">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    Antes
                  </span>
                  Doces, bolos e encomendas. Chame no direct.
                </div>
                <div className="rounded-xl border border-brand-green/25 bg-brand-green/[0.05] p-4 text-neutral-200">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-brand-green">
                    Depois
                  </span>
                  Bolos artesanais em Guarulhos para comemorações especiais. Consulte sabores e datas pelo WhatsApp.
                </div>
              </div>
            </article>

            <article className="p-6 md:p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-green">
                Exemplo demonstrativo · Calendário
              </div>
              <div className="mt-6 space-y-3">
                {[
                  ["SEG", "Apresente o produto e seu diferencial"],
                  ["QUA", "Mostre bastidores e processo"],
                  ["SEX", "Faça uma oferta com próximo passo claro"],
                ].map(([day, content]) => (
                  <div key={day} className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                    <span className="font-mono text-[10px] tracking-wider text-brand-green">{day}</span>
                    <span className="text-sm text-neutral-300">{content}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {trustPoints.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={120 + index * 80}>
              <article className="h-full rounded-2xl border border-white/[0.08] bg-black/30 p-6 backdrop-blur-md">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-brand-green/25 bg-brand-green/10 text-brand-green">
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={360}>
          <div className="mt-10 flex justify-center">
            <WhatsAppLink source="trust" className="btn-primary">
              Agendar Diagnóstico
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
