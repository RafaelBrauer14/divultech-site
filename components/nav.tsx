"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { whatsappLink, type SiteContent } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

const menuKeys = ["marca.menu1", "marca.menu2", "marca.menu3", "marca.menu4", "marca.menu5"] as const;

const links = [
  { href: "#quem-somos", label: "Quem somos" },
  { href: "#metodo", label: "Método" },
  { href: "#servicos", label: "Serviços" },
  { href: "#planos", label: "Sprint" },
  { href: "#faq", label: "Perguntas" },
];

export function Nav({ content }: { content: SiteContent }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -55%", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-colors duration-300",
        scrolled && "border-b border-white/[0.07] bg-ink/85 backdrop-blur-md"
      )}
    >
      <div className="mx-auto max-w-content px-6 md:px-8">
        <div className="flex h-20 items-center justify-between">
          <a href="#top" onClick={() => setOpen(false)} aria-label="Divultech — página inicial">
            <Logo name={content["marca.nome"]} tagline={content["marca.descritor"]} />
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href ? "location" : undefined}
                className={cn(
                  "relative font-mono text-[11px] uppercase tracking-[0.12em] transition-colors after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-brand-green after:transition-[width] after:duration-[240ms] hover:text-white",
                  active === l.href
                    ? "text-white after:w-full"
                    : "text-neutral-300 after:w-0",
                )}
              >
                {content[menuKeys[i]]}
              </a>
            ))}
          </nav>

          <WhatsAppLink href={whatsappLink(content)} source="nav_desktop" className="btn-primary hidden md:inline-flex">
            {content["contato.botao"]}
          </WhatsAppLink>

          <button
            ref={menuButtonRef}
            className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-white md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        aria-hidden={!open}
        className={cn(
          "overflow-hidden bg-ink/98 backdrop-blur-md transition-[max-height,visibility] duration-[240ms] ease-out md:hidden",
          open ? "visible max-h-[28rem]" : "invisible max-h-0"
        )}
      >
        <div className="flex flex-col gap-1 px-6 pb-8 pt-2">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              aria-current={active === l.href ? "location" : undefined}
              className={cn(
                "flex min-h-11 items-center border-b border-white/[0.09] py-3 font-display text-2xl transition-colors",
                active === l.href ? "text-brand-green" : "text-white",
              )}
            >
              {content[menuKeys[i]]}
            </a>
          ))}
          <WhatsAppLink
            href={whatsappLink(content)}
            source="nav_mobile"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="btn-primary mt-6 justify-center"
          >
            {content["contato.botao"]}
          </WhatsAppLink>
        </div>
      </div>
    </header>
  );
}
