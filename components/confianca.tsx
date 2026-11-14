import type { SiteContent } from "@/lib/content";
import { MapPin, MessageCircle, UserRound } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";
import { whatsappLink } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

export function Confianca({ content }: { content: SiteContent }) {
  const trustPoints = [
    {
      icon: UserRound,
      title: content["confianca.title1"],
      description: content["confianca.description1"],
    },
    {
      icon: MapPin,
      title: content["confianca.title2"],
      description: content["confianca.description2"],
    },
    {
      icon: MessageCircle,
      title: content["confianca.title3"],
      description: content["confianca.description3"],
    },
  ];
  return (
    <section className="section section-alt" aria-labelledby="confianca-title">
      <SectionBackdrop
        src="/backgrounds/philosophy-growth.webp"
        position="right center"
        shade="left"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">{content["confianca.texto1"]}</span>
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-6 grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <h2
              id="confianca-title"
              className="font-display text-3xl leading-tight tracking-tight text-white md:text-4xl"
            >{content["confianca.texto2"]}</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-neutral-400">{content["confianca.texto3"]}</p>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-12 grid overflow-hidden rounded-2xl border border-white/[0.12] bg-black/45 backdrop-blur-md md:grid-cols-2">
            <article className="border-b border-white/[0.1] p-6 md:border-b-0 md:border-r md:p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-green">{content["confianca.texto4"]}</div>
              <div className="mt-6 grid gap-3 text-sm">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-neutral-400">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-neutral-400">{content["confianca.texto5"]}</span>{content["confianca.texto6"]}</div>
                <div className="rounded-xl border border-brand-green/25 bg-brand-green/[0.05] p-4 text-neutral-200">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-brand-green">{content["confianca.texto7"]}</span>{content["confianca.texto8"]}</div>
              </div>
            </article>

            <article className="p-6 md:p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-brand-green">{content["confianca.texto9"]}</div>
              <div className="mt-6 space-y-3">
                {[
                  ["SEG", content["confianca.item1"]],
                  ["QUA", content["confianca.item2"]],
                  ["SEX", content["confianca.item3"]],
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
            <WhatsAppLink href={whatsappLink(content)} source="trust" className="btn-primary">
              {content["contato.botao"]}
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
