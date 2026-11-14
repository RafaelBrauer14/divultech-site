import type { SiteContent } from "@/lib/content";
import {
  UserRoundCheck,
  LayoutTemplate,
  GalleryHorizontal,
  MessageCircle,
  Star,
  Palette,
  CalendarDays,
} from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

export function Servicos({ content }: { content: SiteContent }) {
  const services = [
    { icon: UserRoundCheck, title: content["servicos.title1"], text: content["servicos.text1"] },
    { icon: Palette, title: content["servicos.title2"], text: content["servicos.text2"] },
    { icon: GalleryHorizontal, title: content["servicos.title3"], text: content["servicos.text3"] },
    { icon: CalendarDays, title: content["servicos.title4"], text: content["servicos.text4"] },
    { icon: LayoutTemplate, title: content["servicos.title5"], text: content["servicos.text5"] },
    { icon: MessageCircle, title: content["servicos.title6"], text: content["servicos.text6"] },
    { icon: Star, title: content["servicos.nfcTitulo"], text: content["servicos.nfcTexto"] },
  ];
  return (
    <section id="servicos" className="section">
      <SectionBackdrop
        src="/backgrounds/services-production.webp"
        position="center"
        shade="center"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">{content["servicos.texto1"]}</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-14 mt-6 max-w-xl font-display text-3xl tracking-tight text-white md:text-4xl">{content["servicos.texto2"]}</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 50}>
              <div className="service-card">
                <s.icon size={22} strokeWidth={1.6} className="mb-4 text-brand-green" />
                <h3 className="mb-2 font-display text-base leading-snug text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
