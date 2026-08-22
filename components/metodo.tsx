import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

const steps = [
  { n: "01", title: "Diagnóstico", text: "Entendemos seu negócio, seu público, seu perfil e três concorrentes." },
  { n: "02", title: "Direção", text: "Organizamos a mensagem, a bio, o caminho para o WhatsApp e o calendário." },
  { n: "03", title: "Criação", text: "Produzimos as peças, Stories, textos e a campanha da sua vitrine digital." },
  { n: "04", title: "Entrega e ajuste", text: "Apresentamos tudo, aplicamos uma rodada consolidada e deixamos os próximos passos claros." },
];

export function Metodo() {
  return (
    <section id="metodo" className="section section-alt">
      <SectionBackdrop
        src="/backgrounds/method-workflow.webp"
        position="right center"
        opacity="medium"
        shade="left"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Método Divultech</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-16 mt-6 max-w-xl font-display text-3xl tracking-tight text-white md:text-4xl">
            Da conversa inicial à vitrine pronta em até 10 dias úteis.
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
                <p className="text-sm leading-relaxed text-neutral-400">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
