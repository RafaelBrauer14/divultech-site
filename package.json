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
- [ ] Trocar `https://www.divultech.com.br` pelo domínio real em
      `app/layout.tsx`, `app/sitemap.ts` e `app/robots.ts`.
- [ ] Adicionar uma imagem real em `public/og-image.png` (1200x630) para o
      compartilhamento em redes sociais (Open Graph / Twitter Card).
- [ ] Se houver logotipo oficial em arquivo (SVG/PNG), substituir o wordmark
      recriado em `components/logo.tsx`.
- [ ] Trocar as fotos ilustrativas do Hero (atualmente um elemento gráfico
      abstrato) por fotos reais da empresa/fundador, conforme o briefing pede
      evitar imagens de banco de imagens.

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
