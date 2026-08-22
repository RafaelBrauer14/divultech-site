import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

export function QuemSomos() {
  return (
    <section id="quem-somos" className="section">
      <SectionBackdrop
        src="/backgrounds/about-partnership.webp"
        position="left center"
        shade="right"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <div className="grid gap-10 md:grid-cols-[0.5fr_1fr] md:gap-20">
          <Reveal>
            <span className="eyebrow">Quem somos</span>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <h2 className="mb-6 font-display text-3xl leading-tight tracking-tight text-white md:text-4xl">
                Estratégia próxima, com atendimento de verdade.
              </h2>
              <p className="max-w-2xl text-lg leading-relaxed text-neutral-400">
                Eu sou Rafael, responsável pela Divultech. Atendo pequenos negócios
                de Guarulhos e região diretamente, do diagnóstico à entrega, para
                entender a rotina de cada empresa e organizar uma comunicação que
                faça sentido para seus clientes.
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-400">
                Aqui você conversa com quem planeja e executa o trabalho. Primeiro
                entendemos o momento do negócio; depois definimos um escopo claro e
                colocamos a estratégia em prática, sem pacotes genéricos ou promessas
                impossíveis.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
