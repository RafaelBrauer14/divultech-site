import { NextRequest, NextResponse } from "next/server";
import { configurePassword, credentials, issueSession, sessionAge, sessionName, validPassword, validSession } from "@/lib/admin-auth";
import { parseContent } from "@/lib/content";
import { publish, PublishConflict, storageReady } from "@/lib/content-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function reply(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}

export async function POST(request: NextRequest) {
  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  if (!host || !origin || ![ `https://${host}`, ...(!process.env.VERCEL ? [`http://${host}`] : []) ].includes(origin)) {
    return reply({ error: "Origem da solicitação não autorizada." }, 403);
  }
  const length = Number(request.headers.get("content-length"));
  if (!request.headers.get("content-type")?.startsWith("application/json") || length > 256_000) {
    return reply({ error: "Solicitação inválida." }, 400);
  }
  let body;
  try {
    const raw = await request.text();
    if (raw.length > 256_000) return reply({ error: "O conteúdo é muito longo." }, 413);
    body = JSON.parse(raw);
  } catch {
    return reply({ error: "Solicitação inválida." }, 400);
  }
  const cookie = { httpOnly: true, sameSite: "strict" as const, secure: Boolean(process.env.VERCEL), path: "/admin" };
  let identity;
  try {
    identity = await credentials();
  } catch {
    return reply({ error: "O acesso está temporariamente indisponível." }, 503);
  }
  if (body?.action === "setup") {
    if (!storageReady() || !identity || identity.passwordHash) return reply({ error: "A configuração inicial está indisponível." }, 409);
    if (typeof body.code !== "string" || typeof body.password !== "string") return reply({ error: "Dados inválidos." }, 400);
    try {
      if (!(await configurePassword(body.code, body.password))) {
        return reply({ error: "Confira o código e escolha uma senha nova com pelo menos 16 caracteres." }, 400);
      }
      return reply({ ok: true });
    } catch {
      return reply({ error: "Não foi possível configurar a senha. Recarregue a página para tentar novamente." }, 503);
    }
  }
  if (body?.action === "login") {
    if (!identity?.passwordHash) return reply({ error: "O acesso ainda não foi configurado." }, 503);
    if (typeof body.password !== "string" || !(await validPassword(body.password, identity))) return reply({ error: "Senha inválida." }, 401);
    const response = reply({ ok: true });
    response.cookies.set(sessionName, issueSession(identity), { ...cookie, maxAge: sessionAge });
    return response;
  }
  if (!validSession(request.cookies.get(sessionName)?.value, identity)) {
    return reply({ error: "Sua sessão terminou. Entre novamente." }, 401);
  }
  if (body?.action === "logout") {
    const response = reply({ ok: true });
    response.cookies.set(sessionName, "", { ...cookie, maxAge: 0 });
    return response;
  }
  if (body?.action !== "publish" || typeof body.version !== "string" || body.version.length > 256) {
    return reply({ error: "Solicitação inválida." }, 400);
  }
  if (!storageReady()) return reply({ error: "O armazenamento ainda não foi configurado." }, 503);
  let content;
  try {
    content = parseContent(body.content, true);
  } catch (error) {
    return reply({ error: (error as Error).message }, 422);
  }
  try {
    return reply(await publish(content, body.version));
  } catch (error) {
    if (error instanceof PublishConflict) {
      return reply({ error: "Outra edição foi publicada. Copie suas alterações e recarregue o painel antes de tentar novamente." }, 409);
    }
    console.error("Divultech: falha ao publicar conteúdo.");
    return reply({ error: "Não foi possível publicar. Suas alterações continuam no formulário." }, 503);
  }
}
