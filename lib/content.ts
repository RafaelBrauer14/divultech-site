import { contentSections } from "./content-fields";

export type ContentField = (typeof contentSections)[number]["fields"][number];
export type SiteContent = Record<ContentField["key"], string>;
export const fields: readonly ContentField[] = contentSections.flatMap(
  (section): readonly ContentField[] => section.fields,
);
export const defaults = Object.fromEntries(fields.map(({ key, value }) => [key, value])) as SiteContent;

export function fieldLimit(field: ContentField) {
  return "kind" in field ? 40 : 600;
}

export function parseContent(value: unknown, requireAll = false): SiteContent {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Conteúdo inválido.");
  const source = value as Record<string, unknown>;
  const result = { ...defaults };
  for (const field of fields) {
    const input = Object.hasOwn(source, field.key) ? source[field.key] : undefined;
    if (input === undefined && !requireAll) continue;
    if (typeof input !== "string" || !input.trim() || input.trim().length > fieldLimit(field)) {
      throw new Error(`Revise o campo “${field.label}”.`);
    }
    const normalized = input.trim().replace(/\s+/g, " ");
    if ("kind" in field) {
      if (field.kind === "phone" && !/^[1-9]\d{9,14}$/.test(normalized)) {
        throw new Error("Informe o WhatsApp com código do país e DDD, usando apenas números.");
      }
      if (field.kind === "instagram" && !/^[a-z0-9_.]{1,30}$/i.test(normalized)) {
        throw new Error("Informe apenas o usuário do Instagram, sem @ ou link.");
      }
    }
    result[field.key] = normalized;
  }
  return result;
}

export function whatsappLink(content: SiteContent) {
  return `https://wa.me/${content["contato.whatsapp"]}?text=${encodeURIComponent(content["contato.mensagem"])}`;
}

export function instagramLink(content: SiteContent) {
  return `https://instagram.com/${content["contato.instagram"]}`;
}
