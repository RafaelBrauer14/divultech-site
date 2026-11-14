import type { SiteContent } from "@/lib/content";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

export function QuemSomos({ content }: { content: SiteContent }) {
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
            <span className="eyebrow">{content["quem_somos.texto1"]}</span>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <h2 className="mb-6 font-display text-3xl leading-tight tracking-tight text-white md:text-4xl">{content["quem_somos.texto2"]}</h2>
              <p className="max-w-2xl text-lg leading-relaxed text-neutral-400">{content["quem_somos.texto3"]}</p>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-400">{content["quem_somos.texto4"]}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
