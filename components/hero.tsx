"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionBackdrop } from "./section-backdrop";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-28 pt-40 md:pb-40 md:pt-52">
      <SectionBackdrop src="/backgrounds/studio-phone.png" opacity="medium" priority />
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-content px-6 md:px-8">
        <div className="grid items-center gap-16 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <span className="eyebrow">Marketing estratégico para pequenos negócios</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-[2.5rem] leading-[1.08] tracking-tight text-white sm:text-6xl md:text-6xl">
                Sua empresa merece um marketing que gera resultados de verdade.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-400">
                Organizamos sua comunicação, fortalecemos sua presença digital e
                criamos estratégias pensadas para o seu negócio — sem fórmulas
                prontas, sem soluções genéricas.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href="#contato" className="btn-primary">
                  Agendar Diagnóstico <ArrowUpRight size={16} />
                </a>
                <a href="#metodo" className="btn-ghost">
                  Conhecer o método
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="relative mx-auto aspect-[4/5] max-w-sm">
              <div className="absolute inset-0 rounded-full border border-brand-green/[0.18]">
                <div className="absolute inset-[14%] rounded-full border border-white/[0.06]" />
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(0,240,82,0.35), transparent 30%)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                />
              </div>

              <div className="absolute inset-[8%] rounded-[20px] border border-white/[0.07] bg-white/[0.03] p-7 backdrop-blur-sm">
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-green">
                  Diagnóstico em andamento
                </div>
                <div className="space-y-3">
                  <div className="skeleton-line w-full" />
                  <div className="skeleton-line w-4/5" />
                  <div className="skeleton-line w-3/5" />
                </div>
                <div className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-500">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-brand-green" />
                  analisando presença digital
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
