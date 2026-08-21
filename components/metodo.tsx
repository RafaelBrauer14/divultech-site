import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

const steps = [
  { n: "01", title: "Diagnóstico", text: "Entendemos seu negócio, seu público e seus desafios reais." },
  { n: "02", title: "Planejamento", text: "Traçamos uma estratégia sob medida, sem fórmulas prontas." },
  { n: "03", title: "Captação", text: "Registramos fotos e vídeos que representam sua marca de verdade." },
  { n: "04", title: "Produção", text: "Transformamos o material captado em conteúdo estratégico." },
  { n: "05", title: "Publicação", text: "Organizamos e publicamos com consistência e propósito." },
  { n: "06", title: "Acompanhamento", text: "Medimos resultados e ajustamos a rota continuamente." },
  { n: "07", title: "Evolução contínua", text: "Crescemos junto com o seu negócio, sempre." },
];

export function Metodo() {
  return (
    <section id="metodo" className="section section-alt">
      <SectionBackdrop src="/backgrounds/analytics-workspace.png" opacity="medium" />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Método Divultech</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-16 mt-6 max-w-xl font-display text-3xl tracking-tight text-white md:text-4xl">
            Um processo real, não uma promessa vaga.
          </h2>
        </Reveal>

        <div>
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 70} className="timeline-item">
              <div className="timeline-marker">
                <span className="font-mono text-[11px] text-brand-green">{step.n}</span>
              </div>
              <div className="pt-1.5">
                <h3 className="mb-1.5 font-display text-lg text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-500">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
