"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, ChevronDown, ExternalLink, Eye, LockKeyhole, LogOut } from "lucide-react";
import { contentSections } from "@/lib/content-fields";
import { fieldLimit, parseContent, type SiteContent } from "@/lib/content";

type Snapshot = { content: SiteContent; version: string; publishedAt: string | null };
type Notice = { text: string; error?: boolean };
const inputClass = "mt-2 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-3 text-sm text-white focus:border-brand-green focus:outline-none focus:ring-1 focus:ring-brand-green";

async function perform(payload: object) {
  const response = await fetch("/admin/api", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) throw new Error(result?.error || "Não foi possível concluir. Tente novamente.");
  return result;
}

export function AdminLogin({ setup }: { setup: boolean }) {
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setNotice("");
    try {
      if (setup) {
        if (data.get("password") !== data.get("repeat")) throw new Error("As duas senhas precisam ser iguais.");
        await perform({ action: "setup", code: data.get("code"), password: data.get("password") });
      }
      await perform({ action: "login", password: data.get("password") });
      window.location.replace("/admin");
    } catch (error) {
      setNotice((error as Error).message);
      setBusy(false);
    }
  }
  return (
    <form onSubmit={login} className="max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      {setup && (
        <label className="mb-4 block text-sm">
          Código de primeiro acesso
          <input className={inputClass} name="code" autoComplete="one-time-code" required maxLength={128} />
        </label>
      )}
      <label className="block text-sm">
        {setup ? "Crie uma senha (mínimo de 16 caracteres)" : "Senha de administrador"}
        <input className={inputClass} type="password" autoComplete={setup ? "new-password" : "current-password"} name="password" required minLength={setup ? 16 : undefined} maxLength={256} />
      </label>
      {setup && (
        <label className="mt-4 block text-sm">
          Confirme a senha
          <input className={inputClass} name="repeat" type="password" autoComplete="new-password" required minLength={16} maxLength={256} />
        </label>
      )}
      {notice && <p role="alert" className="mt-4 text-red-300">{notice}</p>}
      <button className="btn-primary mt-5 disabled:opacity-50" disabled={busy}>
        <LockKeyhole size={16} aria-hidden /> {busy ? "Aguarde…" : setup ? "Criar senha e entrar" : "Entrar"}
      </button>
    </form>
  );
}

export function AdminEditor({ initial }: { initial: Snapshot }) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial.content);
  const [notice, setNotice] = useState<Notice>();
  const [review, setReview] = useState<SiteContent>();
  const [busy, setBusy] = useState(false);
  const changes = Object.keys(saved.content).filter((key) => {
    const k = key as keyof SiteContent;
    return saved.content[k] !== draft[k];
  });
  const dirty = changes.length > 0;

  useEffect(() => {
    if (!dirty) return;
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function reviewChanges(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(undefined);
    try {
      const normalized = parseContent(draft, true);
      if (!changes.some((key) => normalized[key as keyof SiteContent] !== saved.content[key as keyof SiteContent])) {
        setDraft(saved.content);
        setNotice({ text: "Os textos são iguais aos que já estão publicados." });
        return;
      }
      setReview(normalized);
    } catch (error) {
      setNotice({ text: (error as Error).message, error: true });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function publishChanges() {
    if (!review) return;
    setBusy(true);
    try {
      const result: Snapshot = await perform({ action: "publish", version: saved.version, content: review });
      setDraft(result.content);
      setSaved(result);
      setReview(undefined);
      setNotice({ text: "Alterações publicadas no site." });
    } catch (error) {
      setNotice({ text: (error as Error).message, error: true });
      setReview(undefined);
    } finally {
      setBusy(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function logout() {
    if (dirty && !window.confirm("Sair e descartar as alterações ainda não publicadas?")) return;
    setBusy(true);
    try {
      await perform({ action: "logout" });
      setDraft(saved.content);
      window.setTimeout(() => window.location.replace("/admin"), 100);
    } catch (error) {
      setNotice({ text: (error as Error).message, error: true });
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-neutral-300">
          {saved.publishedAt ? `Última publicação: ${new Date(saved.publishedAt).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}` : "Exibindo os textos iniciais do site."}
        </p>
        <div className="flex gap-5 text-sm">
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-brand-green"><ExternalLink size={15} aria-hidden /> Ver site</a>
          <button type="button" onClick={logout} disabled={busy} className="flex items-center gap-2 text-neutral-300 hover:text-white"><LogOut size={15} aria-hidden /> Sair</button>
        </div>
      </div>
      {notice && <p role={notice.error ? "alert" : "status"} className={`mb-5 rounded-lg border px-4 py-3 ${notice.error ? "border-red-400/30 text-red-300" : "border-brand-green/30 text-brand-green"}`}>{notice.text}</p>}
      {review ? (
        <section aria-labelledby="review-title" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
          <h2 id="review-title" className="font-display text-xl">Revise as alterações</h2>
          <p className="mt-2 text-sm text-neutral-300">Confira os novos textos antes de colocá-los no ar.</p>
          <dl className="my-5 divide-y divide-white/10">
            {contentSections.flatMap((section) => section.fields.filter(({ key }) => saved.content[key] !== review[key]).map(({ key, label }) => (
              <div key={key} className="py-4">
                <dt className="text-sm text-neutral-300">{section.label} · {label}</dt>
                <dd className="mt-2 break-words text-white">{review[key]}</dd>
              </div>
            )))}
          </dl>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={publishChanges} disabled={busy} className="btn-primary disabled:opacity-50"><Check size={16} aria-hidden />{busy ? "Publicando…" : "Publicar no site"}</button>
            <button type="button" onClick={() => setReview(undefined)} disabled={busy} className="min-h-11 px-2 text-sm text-neutral-300">Voltar à edição</button>
          </div>
        </section>
      ) : (
        <form onSubmit={reviewChanges}>
          <div className="grid gap-3">
            {contentSections.map((section) => (
              <details key={section.id} className="group rounded-xl border border-white/10 bg-white/[0.03]">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 font-display text-lg sm:px-6">
                  {section.label}
                  <ChevronDown size={18} aria-hidden className="text-neutral-400 group-open:rotate-180" />
                </summary>
                <div className="grid gap-4 border-t border-white/10 p-4 md:grid-cols-2 sm:p-6">
                  {section.fields.map((field) => {
                    const { key, label, value } = field;
                    const props = { value: draft[key], className: inputClass, maxLength: fieldLimit(field), onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setDraft((previous) => ({ ...previous, [key]: event.target.value })) };
                    return (
                      <label key={key} className="block min-w-0 text-sm text-neutral-200">
                        {label}
                        {value.length > 65 ? <textarea {...props} rows={3} /> : <input {...props} type="text" inputMode={"kind" in field && field.kind === "phone" ? "tel" : "text"} />}
                      </label>
                    );
                  })}
                </div>
              </details>
            ))}
          </div>
          <div className="sticky bottom-0 z-10 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-ink/95 p-4">
            <p className="text-sm text-neutral-300">{dirty ? `${changes.length} campo(s) com alterações não publicadas` : "Nenhuma alteração pendente"}</p>
            <button className="btn-primary disabled:cursor-not-allowed disabled:opacity-40" disabled={!dirty}><Eye size={17} aria-hidden /> Revisar alterações</button>
          </div>
        </form>
      )}
    </div>
  );
}
