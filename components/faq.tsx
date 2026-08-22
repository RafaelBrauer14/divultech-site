"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "./section-backdrop";
import { track } from "@vercel/analytics";

const faqs = [
  {
    q: "Quanto custa a Sprint Vitrine Local?",
    a: "A condição de lançamento para os 3 primeiros clientes é R$ 497 à vista ou 2x de R$ 265. O pagamento pode ser dividido em 50% para iniciar e 50% antes da entrega final.",
  },
  {
    q: "O que preciso enviar para começar?",
    a: "Depois do diagnóstico, pedimos as informações do negócio, acessos e materiais necessários para produzir o conteúdo. O prazo começa quando esse material estiver completo.",
  },
  {
    q: "Fotos e vídeos estão incluídos?",
    a: "A Sprint usa os materiais enviados pelo cliente e inclui a criação das peças previstas no escopo. Quando uma captação presencial for necessária, ela é avaliada e combinada separadamente antes do início.",
  },
  {
    q: "A Divultech publica o conteúdo no meu perfil?",
    a: "A Sprint entrega o conteúdo e o calendário organizados para uso. Publicação e gestão contínua não fazem parte desta entrega pontual e podem ser avaliadas depois do primeiro ciclo.",
  },
  {
    q: "O investimento em anúncios está incluído?",
    a: "Não. A Sprint prepara a comunicação e a campanha, mas qualquer verba de mídia é separada e só será considerada se fizer sentido para o negócio.",
  },
  {
    q: "Quantas alterações posso pedir?",
    a: "Está incluída uma rodada consolidada de revisão. Assim, você reúne os ajustes de uma vez e a entrega continua dentro do prazo combinado.",
  },
  {
    q: "A Sprint garante vendas?",
    a: "Não. O trabalho organiza sua presença digital e prepara conteúdos para incentivar conversas e pedidos, mas não promete uma quantidade específica de vendas.",
  },
  {
    q: "O atendimento é presencial ou remoto?",
    a: "O diagnóstico pode ser feito remotamente. A Divultech atende diretamente a partir de Guarulhos e alinha qualquer necessidade presencial antes do início.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <SectionBackdrop
        src="/backgrounds/faq-consultation.webp"
        position="center"
        shade="center"
      />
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
            const buttonId = `faq-button-${i}`;
            const panelId = `faq-panel-${i}`;
            return (
              <div key={item.q}>
                <button
                  id={buttonId}
                  className="group flex min-h-11 w-full items-center justify-between gap-4 py-6 text-left"
                  onClick={() => {
                    setOpen(isOpen ? null : i);
                    if (!isOpen) track("faq_open", { question: item.q });
                  }}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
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
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                >
                  <p className="pb-6 pr-8 text-sm leading-relaxed text-neutral-300">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
