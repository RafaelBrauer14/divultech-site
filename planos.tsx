import { MessageCircle, Instagram } from "lucide-react";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-14">
      <div className="mx-auto max-w-content px-6 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-500">
              Marketing estratégico para pequenos negócios que querem crescer de
              verdade.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="https://wa.me/5511912467500"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-brand-green"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a
              href="https://instagram.com/divultech_"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-brand-green"
            >
              <Instagram size={16} /> @divultech_
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/[0.06] pt-8 md:flex-row">
          <span className="font-mono text-[11px] tracking-wide text-neutral-600">
            © {new Date().getFullYear()} Divultech Publicidade e Propaganda. Todos os direitos reservados.
          </span>
          <div className="flex gap-6 font-mono text-[11px] uppercase tracking-wide text-neutral-600">
            <a href="#quem-somos" className="transition-colors hover:text-neutral-300">
              Quem somos
            </a>
            <a href="#servicos" className="transition-colors hover:text-neutral-300">
              Serviços
            </a>
            <a href="#planos" className="transition-colors hover:text-neutral-300">
              Planos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
