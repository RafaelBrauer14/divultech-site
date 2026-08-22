import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

export function Filosofia() {
  return (
    <section className="section section-alt">
      <SectionBackdrop
        src="/backgrounds/philosophy-growth.webp"
        position="right center"
        shade="left"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <span className="eyebrow">Nossa filosofia</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 font-display text-3xl leading-[1.15] tracking-tight text-white md:text-5xl">
              Marketing não existe para gerar curtidas.{" "}
              <span className="text-brand-green">Existe para gerar crescimento.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 text-lg leading-relaxed text-neutral-400">
              Cada empresa tem uma história diferente. Cada empreendedor enfrenta
              desafios próprios. Por isso, nunca vendemos soluções prontas —
              primeiro ouvimos, depois entendemos, depois planejamos, depois
              executamos. Nosso sucesso acontece quando nossos clientes crescem.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
