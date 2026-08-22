import {
  UserRoundCheck,
  LayoutTemplate,
  GalleryHorizontal,
  MessageCircle,
  Palette,
  CalendarDays,
} from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

const services = [
  { icon: UserRoundCheck, title: "Perfil mais claro e profissional", text: "Bio, links e chamada para ação organizados." },
  { icon: Palette, title: "Direção visual coerente", text: "Uma presença reconhecível, sem aparência genérica." },
  { icon: GalleryHorizontal, title: "Conteúdo pronto para usar", text: "Peças, carrossel, promocional, Stories e textos." },
  { icon: CalendarDays, title: "15 dias de direção", text: "Calendário para manter consistência depois da entrega." },
  { icon: LayoutTemplate, title: "Campanha estruturada", text: "Mensagem, oferta e próximos passos conectados." },
  { icon: MessageCircle, title: "WhatsApp preparado", text: "Uma abordagem mais clara para receber conversas e pedidos." },
];

export function Servicos() {
  return (
    <section id="servicos" className="section">
      <SectionBackdrop
        src="/backgrounds/services-production.webp"
        position="center"
        shade="center"
      />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Na prática</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-14 mt-6 max-w-xl font-display text-3xl tracking-tight text-white md:text-4xl">
            O que muda na sua presença digital.
          </h2>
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
