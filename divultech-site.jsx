import React, { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  ClipboardCheck,
  Compass,
  Camera,
  Palette,
  Users2,
  RefreshCw,
  MessageSquareText,
  Video,
  TrendingUp,
  Sparkles,
  Heart,
  ChevronDown,
  Check,
  Instagram,
  MessageCircle,
} from "lucide-react";

/* ---------------------------------------------------------
   REVEAL — pequeno hook para animação de entrada ao rolar
--------------------------------------------------------- */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------
   LOGO — wordmark oficial recriado (branco + tagline verde)
--------------------------------------------------------- */
function Logo({ size = "md" }) {
  const scale = size === "lg" ? 1.6 : size === "sm" ? 0.8 : 1;
  return (
    <div className="flex items-center gap-2" style={{ transform: `scale(${scale})`, transformOrigin: "left center" }}>
      <span className="scan-dot" aria-hidden="true" />
      <div className="leading-none">
        <div className="font-display font-semibold text-white text-lg tracking-tight">
          divultech
        </div>
        <div className="font-mono text-[9px] tracking-[0.2em] text-brand-green uppercase -mt-0.5">
          publicidade e propaganda
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   NAV
--------------------------------------------------------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = [
    { href: "#quem-somos", label: "Quem somos" },
    { href: "#metodo", label: "Método" },
    { href: "#servicos", label: "Serviços" },
    { href: "#planos", label: "Planos" },
    { href: "#faq", label: "Perguntas" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-scrolled" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#top" onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <nav className="hidden md:flex items-center gap-9">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav-link font-mono text-[11px] tracking-[0.12em] uppercase text-neutral-300 hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#contato"
            className="hidden md:inline-flex btn-primary"
          >
            Agendar Diagnóstico
          </a>

          <button
            className="md:hidden text-white p-2 -mr-2"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* menu mobile */}
      <div className={`md:hidden mobile-menu ${open ? "mobile-menu-open" : ""}`}>
        <div className="px-6 pb-8 pt-2 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display text-2xl text-white py-3 border-b border-white/[0.06]"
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

/* ---------------------------------------------------------
   HERO
--------------------------------------------------------- */
function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-28 md:pt-52 md:pb-40 overflow-hidden">
      <div className="hero-glow" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-6 md:px-8 relative">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <div>
            <Reveal>
              <span className="eyebrow">Marketing estratégico para pequenos negócios</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display text-white text-[2.5rem] leading-[1.08] sm:text-6xl md:text-6xl mt-6 tracking-tight">
                Sua empresa merece um marketing que gera resultados de verdade.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="text-neutral-400 text-lg mt-6 max-w-lg leading-relaxed">
                Organizamos sua comunicação, fortalecemos sua presença digital e
                criamos estratégias pensadas para o seu negócio — sem fórmulas
                prontas, sem soluções genéricas.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="flex flex-wrap items-center gap-4 mt-10">
                <a href="#contato" className="btn-primary">
                  Agendar Diagnóstico <ArrowUpRight size={16} />
                </a>
                <a href="#metodo" className="btn-ghost">
                  Conhecer o método
                </a>
              </div>
            </Reveal>
          </div>

          {/* visual de destaque — mockup abstrato com "scan" */}
          <Reveal delay={200}>
            <div className="relative aspect-[4/5] max-w-sm mx-auto">
              <div className="scan-ring" aria-hidden="true">
                <div className="scan-sweep" />
              </div>
              <div className="mockup-card">
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-green mb-4">
                  Diagnóstico em andamento
                </div>
                <div className="space-y-3">
                  <div className="skeleton-line w-full" />
                  <div className="skeleton-line w-4/5" />
                  <div className="skeleton-line w-3/5" />
                </div>
                <div className="mt-8 flex items-center gap-2 text-neutral-500 font-mono text-[10px] uppercase tracking-[0.15em]">
                  <span className="pulse-dot" /> analisando presença digital
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   QUEM SOMOS
--------------------------------------------------------- */
function QuemSomos() {
  return (
    <section id="quem-somos" className="section">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-[0.5fr_1fr] gap-10 md:gap-20">
          <Reveal>
            <span className="eyebrow">Quem somos</span>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <h2 className="font-display text-white text-3xl md:text-4xl leading-tight tracking-tight mb-6">
                Mais do que uma agência, uma parceira estratégica.
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed max-w-2xl">
                A Divultech nasceu para atender empreendedores que querem crescer,
                mas ainda não têm um marketing estruturado. Nosso trabalho é
                entender profundamente cada negócio, organizar sua comunicação e
                fortalecer sua presença digital — construindo, junto com você,
                uma marca preparada para crescer.
              </p>
              <p className="text-neutral-400 text-lg leading-relaxed max-w-2xl mt-4">
                Nunca oferecemos soluções genéricas. Primeiro entendemos. Depois
                planejamos. Depois executamos.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   FILOSOFIA
--------------------------------------------------------- */
function Filosofia() {
  return (
    <section className="section section-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <span className="eyebrow">Nossa filosofia</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-white text-3xl md:text-5xl leading-[1.15] tracking-tight mt-6">
              Marketing não existe para gerar curtidas.{" "}
              <span className="text-brand-green">Existe para gerar crescimento.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-neutral-400 text-lg leading-relaxed mt-8">
              Cada empresa tem uma história diferente. Cada empreendedor enfrenta
              desafios próprios. Por isso, nunca vendemos soluções prontas —
              primeiro ouvimos, depois entendemos, depois planejamos, depois
              executamos. Nosso sucesso acontece quando nossos clientes crescem.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   DIFERENCIAIS
--------------------------------------------------------- */
function Diferenciais() {
  const items = [
    { icon: Compass, title: "Diagnóstico antes da venda", text: "Entendemos o seu negócio antes de propor qualquer solução." },
    { icon: Users2, title: "Atendimento próximo", text: "Você fala com quem realmente cuida da sua marca." },
    { icon: Sparkles, title: "Estratégia personalizada", text: "Nada de pacote pronto — cada plano nasce do seu diagnóstico." },
    { icon: MessageSquareText, title: "Conteúdo com propósito", text: "Cada peça é pensada para gerar resultado, não só engajamento." },
    { icon: RefreshCw, title: "Acompanhamento contínuo", text: "Evoluímos a estratégia junto com o crescimento do seu negócio." },
    { icon: Heart, title: "Marketing humanizado", text: "Sem soluções engessadas. Foco real no seu crescimento." },
  ];

  return (
    <section className="section">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Diferenciais</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-white text-3xl md:text-4xl tracking-tight mt-6 mb-14 max-w-xl">
            Por que empresas escolhem a Divultech.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px card-grid">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <div className="diff-card">
                <item.icon size={20} className="text-brand-green mb-5" strokeWidth={1.6} />
                <h3 className="font-display text-white text-lg mb-2">{item.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   MÉTODO — timeline
--------------------------------------------------------- */
function Metodo() {
  const steps = [
    { n: "01", title: "Diagnóstico", text: "Entendemos seu negócio, seu público e seus desafios reais." },
    { n: "02", title: "Planejamento", text: "Traçamos uma estratégia sob medida, sem fórmulas prontas." },
    { n: "03", title: "Captação", text: "Registramos fotos e vídeos que representam sua marca de verdade." },
    { n: "04", title: "Produção", text: "Transformamos o material captado em conteúdo estratégico." },
    { n: "05", title: "Publicação", text: "Organizamos e publicamos com consistência e propósito." },
    { n: "06", title: "Acompanhamento", text: "Medimos resultados e ajustamos a rota continuamente." },
    { n: "07", title: "Evolução contínua", text: "Crescemos junto com o seu negócio, sempre." },
  ];

  return (
    <section id="metodo" className="section section-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Método Divultech</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-white text-3xl md:text-4xl tracking-tight mt-6 mb-16 max-w-xl">
            Um processo real, não uma promessa vaga.
          </h2>
        </Reveal>

        <div className="timeline">
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 70} className="timeline-item">
              <div className="timeline-marker">
                <span className="font-mono text-[11px] text-brand-green">{step.n}</span>
              </div>
              <div className="timeline-content">
                <h3 className="font-display text-white text-lg mb-1.5">{step.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   SERVIÇOS
--------------------------------------------------------- */
function Servicos() {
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

  return (
    <section id="servicos" className="section">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Serviços</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-white text-3xl md:text-4xl tracking-tight mt-6 mb-14 max-w-xl">
            Tudo o que sua marca precisa para crescer com organização.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 50}>
              <div className="service-card">
                <s.icon size={22} className="text-brand-green mb-4" strokeWidth={1.6} />
                <h3 className="font-display text-white text-base leading-snug">{s.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   PLANOS
--------------------------------------------------------- */
function Planos() {
  const plans = [
    {
      name: "Essencial",
      tag: "Para quem está começando",
      goal: "Construir uma presença digital profissional.",
      features: ["Diagnóstico", "Planejamento", "Captação", "Conteúdo estratégico", "Artes personalizadas", "Organização das redes sociais"],
      featured: false,
    },
    {
      name: "Crescimento",
      tag: "O mais escolhido",
      goal: "Transformar presença digital em crescimento constante.",
      features: ["Tudo do Essencial", "Mais estratégia", "Mais acompanhamento", "Maior produção", "Mais otimizações"],
      featured: true,
    },
    {
      name: "Parceiro",
      tag: "Marketing como departamento",
      goal: "Atuar como o departamento estratégico da sua empresa.",
      features: ["Tudo dos planos anteriores", "Consultoria contínua", "Planejamento recorrente", "Reuniões estratégicas", "Captação recorrente", "Acompanhamento completo"],
      featured: false,
    },
  ];

  return (
    <section id="planos" className="section section-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Planos</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-white text-3xl md:text-4xl tracking-tight mt-6 mb-14 max-w-xl">
            Um caminho para cada momento do seu negócio.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div className={`plan-card ${p.featured ? "plan-featured" : ""}`}>
                <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-brand-green mb-4">
                  {p.tag}
                </div>
                <h3 className="font-display text-white text-2xl mb-3">{p.name}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6">{p.goal}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-neutral-300">
                      <Check size={15} className="text-brand-green mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="font-mono text-[11px] text-neutral-500 mb-5">
                  Investimento definido após um diagnóstico personalizado.
                </div>
                <a
                  href="#contato"
                  className={p.featured ? "btn-primary justify-center w-full" : "btn-ghost justify-center w-full"}
                >
                  Solicitar Diagnóstico
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   FAQ
--------------------------------------------------------- */
function FAQ() {
  const faqs = [
    { q: "Quanto custa trabalhar com a Divultech?", a: "O investimento é definido depois de um diagnóstico personalizado — cada negócio tem uma necessidade diferente, e não trabalhamos com pacotes genéricos." },
    { q: "Preciso já ter identidade visual pronta?", a: "Não. Se sua empresa ainda não tem identidade organizada, isso também faz parte do que estruturamos com você durante o processo." },
    { q: "Funciona para qualquer tipo de negócio?", a: "Sim. Atendemos lojas, clínicas, restaurantes, barbearias, salões, prestadores de serviço e empresas familiares — sempre com estratégia pensada para o seu segmento." },
    { q: "Em quanto tempo eu vejo resultado?", a: "Depende do ponto de partida do seu negócio. No diagnóstico, alinhamos expectativas realistas e um plano de evolução contínua." },
    { q: "Como funciona o diagnóstico inicial?", a: "É uma conversa para entender seu negócio, seu público e seus desafios — sem compromisso, para saber se e como podemos ajudar." },
  ];
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <Reveal>
          <span className="eyebrow">Perguntas frequentes</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-white text-3xl md:text-4xl tracking-tight mt-6 mb-12">
            Dúvidas comuns antes de começar.
          </h2>
        </Reveal>

        <div className="divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
          {faqs.map((item, i) => (
            <div key={item.q}>
              <button
                className="w-full flex items-center justify-between gap-4 py-6 text-left group"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span className="font-display text-white text-base md:text-lg group-hover:text-brand-green transition-colors">
                  {item.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-neutral-500 shrink-0 transition-transform duration-300 ${open === i ? "rotate-180 text-brand-green" : ""}`}
                />
              </button>
              <div className={`faq-answer ${open === i ? "faq-answer-open" : ""}`}>
                <p className="text-neutral-500 text-sm leading-relaxed pb-6 pr-8">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   CTA FINAL
--------------------------------------------------------- */
function CTAFinal() {
  return (
    <section id="contato" className="section-cta relative overflow-hidden">
      <div className="hero-glow" aria-hidden="true" />
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center relative">
        <Reveal>
          <span className="eyebrow justify-center">Vamos conversar</span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-display text-white text-4xl md:text-6xl tracking-tight leading-[1.1] mt-6 mb-8">
            Sua empresa pronta para crescer começa numa conversa.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-neutral-400 text-lg max-w-xl mx-auto mb-10">
            Sem pressão, sem enrolação. Vamos entender o seu negócio e mostrar
            como a Divultech pode ajudar você a crescer.
          </p>
        </Reveal>
        <Reveal delay={280}>
          <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer" className="btn-primary btn-lg">
            <MessageCircle size={18} /> Agendar Diagnóstico
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   FOOTER
--------------------------------------------------------- */
function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-14">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <Logo />
            <p className="text-neutral-500 text-sm mt-5 max-w-xs leading-relaxed">
              Marketing estratégico para pequenos negócios que querem crescer de
              verdade.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neutral-300 hover:text-brand-green transition-colors text-sm"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a
              href="https://instagram.com/divultech_"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neutral-300 hover:text-brand-green transition-colors text-sm"
            >
              <Instagram size={16} /> @divultech_
            </a>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-4 mt-14 pt-8 border-t border-white/[0.06]">
          <span className="font-mono text-[11px] text-neutral-600 tracking-wide">
            © {new Date().getFullYear()} Divultech Publicidade e Propaganda. Todos os direitos reservados.
          </span>
          <div className="flex gap-6 font-mono text-[11px] text-neutral-600 uppercase tracking-wide">
            <a href="#quem-somos" className="hover:text-neutral-300 transition-colors">Quem somos</a>
            <a href="#servicos" className="hover:text-neutral-300 transition-colors">Serviços</a>
            <a href="#planos" className="hover:text-neutral-300 transition-colors">Planos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------
   ESTILOS GLOBAIS DO TOKEN SYSTEM
--------------------------------------------------------- */
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap');

      .divultech-root {
        --bg: #0a0a0a;
        --bg-elevated: #121212;
        --green: #00f052;
        --line: rgba(255,255,255,0.07);
        background: var(--bg);
        font-family: 'Inter', system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .divultech-root .font-display { font-family: 'Space Grotesk', system-ui, sans-serif; }
      .divultech-root .font-mono { font-family: 'JetBrains Mono', monospace; }
      .divultech-root .text-brand-green { color: var(--green); }

      .divultech-root .eyebrow {
        display: inline-flex;
        align-items: center;
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--green);
      }

      .divultech-root .section { padding: 6rem 0; }
      .divultech-root .section-alt { background: var(--bg-elevated); }
      .divultech-root .section-cta { padding: 7rem 0; background: var(--bg-elevated); }
      @media (min-width: 768px) {
        .divultech-root .section { padding: 8rem 0; }
      }

      /* nav */
      .divultech-root .nav-scrolled { background: rgba(10,10,10,0.85); backdrop-filter: blur(12px); border-bottom: 1px solid var(--line); }
      .divultech-root .mobile-menu { max-height: 0; overflow: hidden; transition: max-height 0.35s ease; background: rgba(10,10,10,0.98); backdrop-filter: blur(12px); }
      .divultech-root .mobile-menu-open { max-height: 500px; }

      /* botões */
      .divultech-root .btn-primary {
        display: inline-flex; align-items: center; gap: 8px;
        background: var(--green); color: #0a0a0a;
        font-weight: 600; font-size: 14px;
        padding: 12px 22px; border-radius: 999px;
        transition: transform 0.25s ease, box-shadow 0.25s ease;
        box-shadow: 0 0 0 rgba(0,240,82,0);
      }
      .divultech-root .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,240,82,0.25); }
      .divultech-root .btn-lg { padding: 16px 30px; font-size: 15px; }
      .divultech-root .btn-ghost {
        display: inline-flex; align-items: center; gap: 8px;
        color: #e5e5e5; font-size: 14px; font-weight: 500;
        padding: 12px 22px; border-radius: 999px;
        border: 1px solid var(--line);
        transition: border-color 0.25s ease, color 0.25s ease;
      }
      .divultech-root .btn-ghost:hover { border-color: rgba(255,255,255,0.3); color: #fff; }

      /* hero */
      .divultech-root .hero-glow {
        position: absolute; top: -10%; left: 50%; transform: translateX(-50%);
        width: 900px; height: 500px;
        background: radial-gradient(ellipse at center, rgba(0,240,82,0.10) 0%, rgba(0,240,82,0) 65%);
        pointer-events: none;
      }
      .divultech-root .scan-dot {
        width: 8px; height: 8px; border-radius: 999px; background: var(--green);
        box-shadow: 0 0 8px rgba(0,240,82,0.8);
      }
      .divultech-root .scan-ring {
        position: absolute; inset: 0;
        border-radius: 999px;
        border: 1px solid rgba(0,240,82,0.18);
      }
      .divultech-root .scan-ring::before {
        content: ''; position: absolute; inset: 14%;
        border-radius: 999px; border: 1px solid rgba(255,255,255,0.06);
      }
      .divultech-root .scan-sweep {
        position: absolute; inset: 0; border-radius: 999px;
        background: conic-gradient(from 0deg, rgba(0,240,82,0.35), transparent 30%);
        animation: spin 6s linear infinite;
      }
      @keyframes spin { to { transform: rotate(360deg); } }

      .divultech-root .mockup-card {
        position: absolute; inset: 8%;
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--line);
        border-radius: 20px;
        padding: 28px;
        backdrop-filter: blur(6px);
      }
      .divultech-root .skeleton-line { height: 8px; border-radius: 4px; background: rgba(255,255,255,0.08); }
      .divultech-root .pulse-dot {
        width: 6px; height: 6px; border-radius: 999px; background: var(--green);
        animation: pulse 1.6s ease-in-out infinite;
      }
      @keyframes pulse { 0%,100% { opacity: 0.3; } 50% { opacity: 1; } }

      /* diferenciais */
      .divultech-root .card-grid { background: var(--line); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
      .divultech-root .diff-card { background: var(--bg); padding: 32px 28px; transition: background 0.25s ease; height: 100%; }
      .divultech-root .diff-card:hover { background: #101010; }

      /* servicos */
      .divultech-root .service-card {
        border: 1px solid var(--line); border-radius: 14px; padding: 24px;
        transition: border-color 0.25s ease, transform 0.25s ease;
        height: 100%;
      }
      .divultech-root .service-card:hover { border-color: rgba(0,240,82,0.35); transform: translateY(-3px); }

      /* timeline */
      .divultech-root .timeline { position: relative; display: flex; flex-direction: column; gap: 0; }
      .divultech-root .timeline-item { display: flex; gap: 24px; padding-bottom: 40px; position: relative; }
      .divultech-root .timeline-item:not(:last-child)::before {
        content: ''; position: absolute; left: 19px; top: 44px; bottom: 0;
        width: 1px; background: linear-gradient(to bottom, rgba(0,240,82,0.3), var(--line));
      }
      .divultech-root .timeline-marker {
        flex-shrink: 0; width: 40px; height: 40px; border-radius: 999px;
        border: 1px solid rgba(0,240,82,0.35);
        display: flex; align-items: center; justify-content: center;
        background: rgba(0,240,82,0.05);
      }
      .divultech-root .timeline-content { padding-top: 6px; }

      /* planos */
      .divultech-root .plan-card {
        display: flex; flex-direction: column;
        border: 1px solid var(--line); border-radius: 18px;
        padding: 32px 28px; height: 100%;
        background: var(--bg);
        transition: border-color 0.25s ease, transform 0.25s ease;
      }
      .divultech-root .plan-card:hover { transform: translateY(-4px); }
      .divultech-root .plan-featured { border-color: rgba(0,240,82,0.45); background: linear-gradient(180deg, rgba(0,240,82,0.05), transparent 40%); }

      /* faq */
      .divultech-root .faq-answer { max-height: 0; overflow: hidden; transition: max-height 0.35s ease; }
      .divultech-root .faq-answer-open { max-height: 220px; }

      /* reveal on scroll */
      .divultech-root .reveal { opacity: 0; transform: translateY(18px); transition: opacity 0.6s ease, transform 0.6s ease; }
      .divultech-root .reveal-visible { opacity: 1; transform: translateY(0); }

      @media (prefers-reduced-motion: reduce) {
        .divultech-root .reveal { opacity: 1; transform: none; transition: none; }
        .divultech-root .scan-sweep { animation: none; }
        .divultech-root .pulse-dot { animation: none; }
      }

      .divultech-root a, .divultech-root button { -webkit-tap-highlight-color: transparent; }
    `}</style>
  );
}

/* ---------------------------------------------------------
   APP
--------------------------------------------------------- */
export default function DivultechSite() {
  return (
    <div className="divultech-root min-h-screen">
      <GlobalStyles />
      <Nav />
      <main>
        <Hero />
        <QuemSomos />
        <Filosofia />
        <Diferenciais />
        <Metodo />
        <Servicos />
        <Planos />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
}
