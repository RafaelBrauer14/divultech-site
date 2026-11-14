import type { SiteContent } from "@/lib/content";
import { instagramLink } from "@/lib/content";
import { MessageCircle, Instagram } from "lucide-react";
import { Logo } from "./logo";
import { whatsappLink } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

export function Footer({ content }: { content: SiteContent }) {
  return (
    <footer className="border-t border-white/[0.07] py-14">
      <div className="mx-auto max-w-content px-6 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Logo name={content["marca.nome"]} tagline={content["marca.descritor"]} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-400">{content["footer.texto1"]}</p>
          </div>

          <div className="flex flex-col gap-3">
            <WhatsAppLink
              href={whatsappLink(content)} source="footer"
              className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-brand-green"
            >
              <MessageCircle size={16} /> WhatsApp
            </WhatsAppLink>
            <a
              href={instagramLink(content)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-brand-green"
            >
              <Instagram size={16} /> @{content["contato.instagram"]}</a>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/[0.06] pt-8 md:flex-row">
          <span className="font-mono text-[11px] tracking-wide text-neutral-600">
            © {new Date().getFullYear()} {content["marca.nome"]} {content["marca.descritor"]}. Todos os direitos reservados.
          </span>
          <div className="flex flex-wrap justify-center gap-4 font-mono text-[11px] uppercase tracking-wide text-neutral-600">
            <a href="#quem-somos" className="transition-colors hover:text-neutral-300">{content["footer.texto2"]}</a>
            <a href="#servicos" className="transition-colors hover:text-neutral-300">{content["footer.texto3"]}</a>
            <a href="#planos" className="transition-colors hover:text-neutral-300">
              {content["footer.texto4"]}
            </a>
            <a href="/admin" rel="nofollow" className="transition-colors hover:text-neutral-300">Administrador</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
