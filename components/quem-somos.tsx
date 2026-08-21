import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

export function QuemSomos() {
  return (
    <section id="quem-somos" className="section">
      <SectionBackdrop src="/backgrounds/small-business-team.png" reverse />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <div className="grid gap-10 md:grid-cols-[0.5fr_1fr] md:gap-20">
          <Reveal>
            <span className="eyebrow">Quem somos</span>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <h2 className="mb-6 font-display text-3xl leading-tight tracking-tight text-white md:text-4xl">
                Mais do que uma agência, uma parceira estratégica.
              </h2>
              <p className="max-w-2xl text-lg leading-relaxed text-neutral-400">
                A Divultech nasceu para atender empreendedores que querem crescer,
                mas ainda não têm um marketing estruturado. Nosso trabalho é
                entender profundamente cada negócio, organizar sua comunicação e
                fortalecer sua presença digital — construindo, junto com você,
                uma marca preparada para crescer.
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-400">
                Nunca oferecemos soluções genéricas. Primeiro entendemos. Depois
                planejamos. Depois executamos.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
