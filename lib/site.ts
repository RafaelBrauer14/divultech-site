const DEFAULT_SITE_URL = "https://divultech-site.vercel.app";

function resolveSiteUrl(value: string | undefined) {
  if (!value) return DEFAULT_SITE_URL;

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return DEFAULT_SITE_URL;
    }

    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteUrl = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const whatsappNumber = "5511912467500";
export const instagramUrl = "https://instagram.com/divultech_";

