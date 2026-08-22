import { Compass, Users2, Sparkles, MessageSquareText, RefreshCw, Heart } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

const items = [
  {
    icon: Compass,
    title: "Diagnóstico antes da venda",
    text: "Entendemos o seu negócio antes de propor qualquer solução.",
  },
  {
    icon: Users2,
    title: "Atendimento próximo",
    text: "Você fala com quem realmente cuida da sua marca.",
  },
  {
    icon: Sparkles,
    title: "Estratégia personalizada",
    text: "Nada de pacote pronto — cada plano nasce do seu diagnóstico.",
  },
  {
    icon: MessageSquareText,
    title: "Conteúdo com propósito",
    text: "Cada peça é pensada para gerar resultado, não só engajamento.",
  },
  {
    icon: RefreshCw,
    title: "Acompanhamento contínuo",
    text: "Evoluímos a estratégia junto com o crescimento do seu negócio.",
  },
  {
    icon: Heart,
    title: "Marketing humanizado",
    text: "Sem soluções engessadas. Foco real no seu crescimento.",
  },
];

export function Diferenciais() {
  return (
    <section className="section">
      <SectionBackdrop
        src="/backgrounds/differences-custom.webp"
        position="left center"
        shade="center"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Diferenciais</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-14 mt-6 max-w-xl font-display text-3xl tracking-tight text-white md:text-4xl">
            Como vamos trabalhar com você.
          </h2>
        </Reveal>

        <div className="card-grid grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <div className="diff-card">
                <item.icon size={20} strokeWidth={1.6} className="mb-5 text-brand-green" />
                <h3 className="mb-2 font-display text-lg text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
