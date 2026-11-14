import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";

import { createCredential, readCredential } from "./content-store";

export const sessionName = "divultech_admin";
export const sessionAge = 8 * 60 * 60;

const hashFormat = /^[a-f0-9]{32}:[a-f0-9]{128}$/;

export async function credentials() {
  const sessionKey = process.env.DIVULTECH_ADMIN_SESSION_KEY;
  if (!sessionKey || sessionKey.length < 32) return null;
  const overrideHash = process.env.DIVULTECH_ADMIN_PASSWORD_HASH;
  if (overrideHash && hashFormat.test(overrideHash)) return { sessionKey, passwordHash: overrideHash };
  const passwordHash = await readCredential();
  if (passwordHash && !hashFormat.test(passwordHash)) throw new Error("Acesso indisponível.");
  return { sessionKey, passwordHash };
}

type Credentials = NonNullable<Awaited<ReturnType<typeof credentials>>>;

function derive(password: string, salt: Buffer) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, (error, key) => error ? reject(error) : resolve(key));
  });
}

export async function validPassword(password: string, credentials: Credentials | null) {
  if (!credentials?.passwordHash || password.length < 16 || password.length > 256) return false;
  const [salt, expected] = credentials.passwordHash.split(":");
  const actual = await derive(password, Buffer.from(salt, "hex"));
  return timingSafeEqual(actual, Buffer.from(expected, "hex"));
}

export function setupConfigured() {
  return /^[a-f0-9]{64}$/.test(process.env.DIVULTECH_ADMIN_SETUP_HASH ?? "");
}

export async function configurePassword(code: string, password: string) {
  if (!setupConfigured() || code.length > 128 || password.length < 16 || password.length > 256 || password === code) return false;
  const expected = Buffer.from(process.env.DIVULTECH_ADMIN_SETUP_HASH!, "hex");
  if (!timingSafeEqual(createHash("sha256").update(code.trim()).digest(), expected)) return false;
  const salt = randomBytes(16);
  const hash = await derive(password, salt);
  await createCredential(`${salt.toString("hex")}:${hash.toString("hex")}`);
  return true;
}

function signature(payload: string, credentials: Credentials | null) {
  if (!credentials?.passwordHash) return null;
  return createHmac("sha256", credentials.sessionKey)
    .update(createHash("sha256").update(credentials.passwordHash).digest())
    .update(payload)
    .digest();
}

export function issueSession(credentials: Credentials | null) {
  const payload = `${Math.floor(Date.now() / 1000) + sessionAge}.${randomBytes(16).toString("hex")}`;
  const signed = signature(payload, credentials);
  if (!signed) throw new Error("Acesso indisponível.");
  return `${payload}.${signed.toString("hex")}`;
}

export function validSession(token: string | undefined, credentials: Credentials | null) {
  if (!token || !/^\d{10}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(token)) return false;
  const [expiry, nonce, signed] = token.split(".");
  if (Number(expiry) <= Math.floor(Date.now() / 1000)) return false;
  const expected = signature(`${expiry}.${nonce}`, credentials);
  return Boolean(expected && timingSafeEqual(expected, Buffer.from(signed, "hex")));
}
