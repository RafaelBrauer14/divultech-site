import { Check } from "lucide-react";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "./section-backdrop";

const plans = [
  {
    name: "Essencial",
    tag: "Para quem está começando",
    goal: "Construir uma presença digital profissional.",
    features: [
      "Diagnóstico",
      "Planejamento",
      "Captação",
      "Conteúdo estratégico",
      "Artes personalizadas",
      "Organização das redes sociais",
    ],
    featured: false,
  },
  {
    name: "Crescimento",
    tag: "O mais escolhido",
    goal: "Transformar presença digital em crescimento constante.",
    features: [
      "Tudo do Essencial",
      "Mais estratégia",
      "Mais acompanhamento",
      "Maior produção",
      "Mais otimizações",
    ],
    featured: true,
  },
  {
    name: "Parceiro",
    tag: "Marketing como departamento",
    goal: "Atuar como o departamento estratégico da sua empresa.",
    features: [
      "Tudo dos planos anteriores",
      "Consultoria contínua",
      "Planejamento recorrente",
      "Reuniões estratégicas",
      "Captação recorrente",
      "Acompanhamento completo",
    ],
    featured: false,
  },
];

export function Planos() {
  return (
    <section id="planos" className="section section-alt">
      <SectionBackdrop src="/backgrounds/analytics-workspace.png" />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Planos</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-14 mt-6 max-w-xl font-display text-3xl tracking-tight text-white md:text-4xl">
            Um caminho para cada momento do seu negócio.
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div className={cn("plan-card", p.featured && "plan-featured")}>
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.15em] text-brand-green">
                  {p.tag}
                </div>
                <h3 className="mb-3 font-display text-2xl text-white">{p.name}</h3>
                <p className="mb-6 text-sm leading-relaxed text-neutral-500">{p.goal}</p>
                <ul className="mb-8 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-neutral-300">
                      <Check size={15} className="mt-0.5 shrink-0 text-brand-green" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mb-5 font-mono text-[11px] text-neutral-500">
                  Investimento definido após um diagnóstico personalizado.
                </div>
                <a
                  href="#contato"
                  className={cn(
                    "w-full justify-center",
                    p.featured ? "btn-primary" : "btn-ghost"
                  )}
                >
                  Solicitar Diagnóstico
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
