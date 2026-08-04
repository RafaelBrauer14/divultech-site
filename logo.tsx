"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "#quem-somos", label: "Quem somos" },
  { href: "#metodo", label: "Método" },
  { href: "#servicos", label: "Serviços" },
  { href: "#planos", label: "Planos" },
  { href: "#faq", label: "Perguntas" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-colors duration-300",
        scrolled && "border-b border-white/[0.07] bg-ink/85 backdrop-blur-md"
      )}
    >
      <div className="mx-auto max-w-content px-6 md:px-8">
        <div className="flex h-20 items-center justify-between">
          <a href="#top" onClick={() => setOpen(false)} aria-label="Divultech — página inicial">
            <Logo />
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-300 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a href="#contato" className="btn-primary hidden md:inline-flex">
            Agendar Diagnóstico
          </a>

          <button
            className="-mr-2 p-2 text-white md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden bg-ink/98 backdrop-blur-md transition-[max-height] duration-300 ease-in-out md:hidden",
          open ? "max-h-[28rem]" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-1 px-6 pb-8 pt-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/[0.06] py-3 font-display text-2xl text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="btn-primary mt-6 justify-center"
          >
            Agendar Diagnóstico
          </a>
        </div>
      </div>
    </header>
  );
}
