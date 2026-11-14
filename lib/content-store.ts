import { BlobPreconditionFailedError, get, put } from "@vercel/blob";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { cache } from "react";
import { defaults, parseContent, type SiteContent } from "./content";

const key = "site-content-v1.json";
const localPath = process.env.VERCEL ? undefined : process.env.DIVULTECH_LOCAL_CONTENT_FILE;

type Snapshot = {
  version: string;
  publishedAt: string | null;
  content: SiteContent;
};

const initial: Snapshot = { version: "initial", publishedAt: null, content: defaults };
export class PublishConflict extends Error {}

export function storageReady() {
  return Boolean(localPath || process.env.BLOB_READ_WRITE_TOKEN);
}

function snapshot(raw: string, version: string): Snapshot {
  const data = JSON.parse(raw);
  return {
    version,
    publishedAt: typeof data.publishedAt === "string" ? data.publishedAt : null,
    content: parseContent(data.content),
  };
}

function digest(raw: string) {
  return createHash("sha256").update(raw).digest("hex");
}

export async function readPublished(): Promise<Snapshot> {
  if (localPath) {
    try {
      const raw = await readFile(localPath, "utf8");
      return snapshot(raw, digest(raw));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return initial;
      throw error;
    }
  }
  if (!storageReady()) return initial;
  const response = await get(key, { access: "private", useCache: false });
  if (!response) return initial;
  if (response.statusCode !== 200) throw new Error("Conteúdo indisponível.");
  return snapshot(await new Response(response.stream).text(), response.blob.etag);
}

export const publicContent = cache(async () => {
  try {
    return (await readPublished()).content;
  } catch {
    console.error("Divultech: não foi possível carregar o conteúdo publicado.");
    return defaults;
  }
});

export async function publish(content: SiteContent, version: string): Promise<Snapshot> {
  const publishedAt = new Date().toISOString();
  const raw = JSON.stringify({ publishedAt, content });
  if (localPath) {
    if ((await readPublished()).version !== version) throw new PublishConflict();
    await mkdir(dirname(localPath), { recursive: true });
    const temp = `${localPath}.${randomUUID()}.tmp`;
    await writeFile(temp, raw, { mode: 0o600 });
    await rename(temp, localPath);
    return { content, publishedAt, version: digest(raw) };
  }
  if (!storageReady()) throw new Error("Armazenamento indisponível.");
  try {
    const result = await put(key, raw, {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: version !== "initial",
      ifMatch: version === "initial" ? undefined : version,
    });
    return { content, publishedAt, version: result.etag };
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError || (await readPublished()).version !== version) {
      throw new PublishConflict();
    }
    throw error;
  }
}

const credentialKey = "admin-credential-v1.json";

export async function readCredential(): Promise<string | null> {
  if (localPath) {
    try {
      return await readFile(credentialPath(), "utf8");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw error;
    }
  }
  if (!storageReady()) return null;
  const response = await get(credentialKey, { access: "private", useCache: false });
  if (!response) return null;
  if (response.statusCode !== 200) throw new Error("Acesso indisponível.");
  return (await new Response(response.stream).json()).hash;
}

function credentialPath() {
  return `${localPath}.admin`;
}

export async function createCredential(hash: string) {
  if (localPath) {
    await mkdir(dirname(credentialPath()), { recursive: true });
    await writeFile(credentialPath(), hash, { mode: 0o600, flag: "wx" });
    return;
  }
  await put(credentialKey, JSON.stringify({ hash }), {
    access: "private",
    allowOverwrite: false,
    addRandomSuffix: false,
    contentType: "application/json",
  });
}
