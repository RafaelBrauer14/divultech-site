# Divultech — Site Oficial

Landing page em Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + lucide-react.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Build de produção

```bash
npm run build
npm start
```

O build foi validado neste ambiente (compila e gera todas as páginas estáticas
sem erros). A única dependência externa em build-time são as fontes do Google
(Space Grotesk, Inter, JetBrains Mono) via `next/font/google` — funcionam
normalmente em qualquer ambiente com acesso à internet.

## Antes de publicar

- [ ] Confirmar/trocar o link do Instagram (`@divultech_`) nesses mesmos arquivos.
- [x] Usar a URL atual `https://divultech-site.vercel.app` como canonical,
      com suporte a domínio futuro por `NEXT_PUBLIC_SITE_URL`.
- [x] Adicionar `public/og.png` (1200x630) para compartilhamento em WhatsApp,
      Instagram, LinkedIn e outras redes.
- [ ] Se houver logotipo oficial em arquivo (SVG/PNG), substituir o wordmark
      recriado em `components/logo.tsx`.
- [x] Aplicar fotografias próprias para cada seção, com tratamento responsivo.
- [x] Direcionar a página para a Sprint Vitrine Local e levar os CTAs ao
      WhatsApp com mensagem preenchida.
- [x] Ativar Web Analytics, Speed Insights e eventos do funil na Vercel.

## Estrutura

```
app/            rotas, layout, SEO (sitemap, robots, metadata), estilos globais
components/     todas as seções da página (Hero, Método, Planos, FAQ etc.)
lib/            utilitário cn() para classes condicionais
```

## Paleta e tipografia

- Preto `#0a0a0a` / cinza elevado `#121212`, branco, verde `#00f052` (só como
  destaque — CTAs, ícones, glow).
- Display: Space Grotesk · Corpo: Inter · Rótulos/mono: JetBrains Mono.
