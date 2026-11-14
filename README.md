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

## Administrador do site

Abra `/admin` (ou use **Administrador** no rodapé). Entre com a senha privada,
abra a seção que deseja editar e escolha **Revisar alterações → Publicar no site**.
A revisão mostra apenas os campos alterados. Os visitantes veem o conteúdo publicado
ao recarregar a página. Os textos originais ficam no código como reserva.

Na Vercel, conecte um **Vercel Blob privado** com `BLOB_READ_WRITE_TOKEN`.
Configure `DIVULTECH_ADMIN_PASSWORD_HASH` e `DIVULTECH_ADMIN_SESSION_KEY`
como variáveis secretas apenas no ambiente autorizado. Para gerar esses valores,
forneça uma senha forte via entrada padrão ao script
`node scripts/admin-secret.mjs`. Guarde a senha em um gerenciador e não faça
commit da saída do script. Para trocar a senha, gere valores novos, atualize
as duas variáveis na Vercel e faça um novo deploy. Isso encerra as sessões antigas.

Para testar sem escrever na Vercel, defina também
`DIVULTECH_LOCAL_CONTENT_FILE` em `.env.local` com o caminho absoluto para um JSON
temporário fora do repositório. Em deployments Vercel, esse modo local é ignorado.

Para primeiro acesso via painel, use `DIVULTECH_ADMIN_SETUP_HASH` (SHA-256 de
um código forte e aleatório) no lugar de `DIVULTECH_ADMIN_PASSWORD_HASH`.
O primeiro administrador usa o código para criar sua senha. O código deixa de
funcionar quando a senha é armazenada no Blob privado, sem aceitar sobrescrita.
A variável de senha permite recuperar o acesso pela Vercel.
