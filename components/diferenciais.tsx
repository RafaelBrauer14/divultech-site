import type { SiteContent } from "@/lib/content";
import { Compass, Users2, Sparkles, MessageSquareText, RefreshCw, Heart } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

export function Diferenciais({ content }: { content: SiteContent }) {
  const items = [
    {
      icon: Compass,
      title: content["diferenciais.title1"],
      text: content["diferenciais.text1"],
    },
    {
      icon: Users2,
      title: content["diferenciais.title2"],
      text: content["diferenciais.text2"],
    },
    {
      icon: Sparkles,
      title: content["diferenciais.title3"],
      text: content["diferenciais.text3"],
    },
    {
      icon: MessageSquareText,
      title: content["diferenciais.title4"],
      text: content["diferenciais.text4"],
    },
    {
      icon: RefreshCw,
      title: content["diferenciais.title5"],
      text: content["diferenciais.text5"],
    },
    {
      icon: Heart,
      title: content["diferenciais.title6"],
      text: content["diferenciais.text6"],
    },
  ];
  return (
    <section className="section">
      <SectionBackdrop
        src="/backgrounds/differences-custom.webp"
        position="left center"
        shade="center"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">{content["diferenciais.texto1"]}</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-14 mt-6 max-w-xl font-display text-3xl tracking-tight text-white md:text-4xl">{content["diferenciais.texto2"]}</h2>
        </Reveal>

        <div className="card-grid grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <div className="diff-card">
                <item.icon size={20} strokeWidth={1.6} className="mb-5 text-brand-green" />
                <h3 className="mb-2 font-display text-lg text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
