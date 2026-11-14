import type { SiteContent } from "@/lib/content";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

export function Metodo({ content }: { content: SiteContent }) {
  const steps = [
    { n: "01", title: content["metodo.title1"], text: content["metodo.text1"] },
    { n: "02", title: content["metodo.title2"], text: content["metodo.text2"] },
    { n: "03", title: content["metodo.title3"], text: content["metodo.text3"] },
    { n: "04", title: content["metodo.title4"], text: content["metodo.text4"] },
  ];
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
          <span className="eyebrow">{content["metodo.texto1"]}</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-16 mt-6 max-w-xl font-display text-3xl tracking-tight text-white md:text-4xl">{content["metodo.texto2"]}</h2>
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
