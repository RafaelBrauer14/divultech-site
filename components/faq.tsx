"use client";

import type { SiteContent } from "@/lib/content";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "./section-backdrop";
import { track } from "@vercel/analytics";

export function FAQ({ content }: { content: SiteContent }) {
  const faqs = [
    {
      q: content["faq.q1"],
      a: content["faq.a1"],
    },
    {
      q: content["faq.q2"],
      a: content["faq.a2"],
    },
    {
      q: content["faq.q3"],
      a: content["faq.a3"],
    },
    {
      q: content["faq.q4"],
      a: content["faq.a4"],
    },
    {
      q: content["faq.q5"],
      a: content["faq.a5"],
    },
    {
      q: content["faq.q6"],
      a: content["faq.a6"],
    },
    {
      q: content["faq.q7"],
      a: content["faq.a7"],
    },
    {
      q: content["faq.q8"],
      a: content["faq.a8"],
    },
  ];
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
          <span className="eyebrow">{content["faq.texto1"]}</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-12 mt-6 font-display text-3xl tracking-tight text-white md:text-4xl">{content["faq.texto2"]}</h2>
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
