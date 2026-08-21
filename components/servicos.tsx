import {
  Compass,
  ClipboardCheck,
  Camera,
  Video,
  Users2,
  Palette,
  Sparkles,
  MessageSquareText,
} from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

const services = [
  { icon: Compass, title: "Marketing Estratégico" },
  { icon: ClipboardCheck, title: "Planejamento de Conteúdo" },
  { icon: Camera, title: "Captação de Fotos" },
  { icon: Video, title: "Captação de Vídeos" },
  { icon: Users2, title: "Gestão de Redes Sociais" },
  { icon: Palette, title: "Design" },
  { icon: Sparkles, title: "Criação de Conteúdo" },
  { icon: MessageSquareText, title: "Consultoria" },
];

export function Servicos() {
  return (
    <section id="servicos" className="section">
      <SectionBackdrop src="/backgrounds/small-business-team.png" reverse />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Serviços</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-14 mt-6 max-w-xl font-display text-3xl tracking-tight text-white md:text-4xl">
            Tudo o que sua marca precisa para crescer com organização.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 50}>
              <div className="service-card">
                <s.icon size={22} strokeWidth={1.6} className="mb-4 text-brand-green" />
                <h3 className="font-display text-base leading-snug text-white">{s.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
