"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "./section-backdrop";

const faqs = [
  {
    q: "Quanto custa trabalhar com a Divultech?",
    a: "O investimento é definido depois de um diagnóstico personalizado — cada negócio tem uma necessidade diferente, e não trabalhamos com pacotes genéricos.",
  },
  {
    q: "Preciso já ter identidade visual pronta?",
    a: "Não. Se sua empresa ainda não tem identidade organizada, isso também faz parte do que estruturamos com você durante o processo.",
  },
  {
    q: "Funciona para qualquer tipo de negócio?",
    a: "Sim. Atendemos lojas, clínicas, restaurantes, barbearias, salões, prestadores de serviço e empresas familiares — sempre com estratégia pensada para o seu segmento.",
  },
  {
    q: "Em quanto tempo eu vejo resultado?",
    a: "Depende do ponto de partida do seu negócio. No diagnóstico, alinhamos expectativas realistas e um plano de evolução contínua.",
  },
  {
    q: "Como funciona o diagnóstico inicial?",
    a: "É uma conversa para entender seu negócio, seu público e seus desafios — sem compromisso, para saber se e como podemos ajudar.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section">
      <SectionBackdrop src="/backgrounds/studio-phone.png" reverse />
      <div className="relative z-10 mx-auto max-w-3xl px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Perguntas frequentes</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-12 mt-6 font-display text-3xl tracking-tight text-white md:text-4xl">
            Dúvidas comuns antes de começar.
          </h2>
        </Reveal>

        <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  className="group flex w-full items-center justify-between gap-4 py-6 text-left"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base text-white transition-colors group-hover:text-brand-green md:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={cn(
                      "shrink-0 text-neutral-500 transition-transform duration-300",
                      isOpen && "rotate-180 text-brand-green"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-[max-height] duration-300 ease-in-out",
                    isOpen ? "max-h-56" : "max-h-0"
                  )}
                >
                  <p className="pb-6 pr-8 text-sm leading-relaxed text-neutral-500">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
