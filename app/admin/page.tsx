import Link from "next/link";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminEditor, AdminLogin } from "./editor";
import { credentials, sessionName, setupConfigured, validSession } from "@/lib/admin-auth";
import { readPublished, storageReady } from "@/lib/content-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Administrador",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const identity = await credentials().catch(() => null);
  const configured = storageReady() && Boolean(identity?.passwordHash || (identity && setupConfigured()));
  const signedIn = validSession((await cookies()).get(sessionName)?.value, identity);
  let current = null;
  if (configured && signedIn) {
    try {
      current = await readPublished();
    } catch {
      console.error("Divultech: painel não conseguiu carregar o conteúdo.");
    }
  }
  return (
    <main className="min-h-screen bg-ink px-5 py-10 text-white sm:px-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="inline-block text-sm text-neutral-300 hover:text-brand-green">← Voltar ao site</Link>
        <header className="mb-8 mt-8 border-b border-white/10 pb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-brand-green">Divultech</p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl">Administrador do site</h1>
          <p className="mt-2 text-neutral-300">Edite o conteúdo das seções e publique quando estiver pronto.</p>
        </header>
        {!configured ? <p role="status">O painel ainda precisa ser configurado.</p>
          : !signedIn ? <AdminLogin setup={!identity?.passwordHash} />
          : current ? <AdminEditor initial={current} />
          : <p role="status">O conteúdo não pôde ser carregado. Recarregue a página para tentar de novo.</p>}
      </div>
    </main>
  );
}
