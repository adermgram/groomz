// The public address of the website, used for every link we put in an email (and for SEO metadata).
const FALLBACK = "https://groomzmen.de";
const clean = (u: string) => u.trim().replace(/\/+$/, "");
const hostOf = (u: string) => {
  try {
    return new URL(u).host.toLowerCase();
  } catch {
    return "";
  }
};

/**
 * Canonical base URL, e.g. https://groomzmen.de. Uses NEXT_PUBLIC_SITE_URL, but never a *.vercel.app address:
 * those are Vercel's own deployment URLs, some of which stop working after a new deploy ("404 NOT_FOUND"),
 * so a link to them in an email can break later. In that case the real domain is used instead.
 */
export function siteUrl(): string {
  const env = clean(process.env.NEXT_PUBLIC_SITE_URL || "");
  if (env && hostOf(env) && !hostOf(env).endsWith(".vercel.app")) return env;
  return FALLBACK;
}

/**
 * Base URL for links in emails sent while handling a request.
 * Always the real domain, so links can't point at a temporary deployment address. The only exception is
 * localhost, so emails made during local development open the local site.
 */
export function baseUrlFrom(headers: Headers): string {
  const host = (headers.get("x-forwarded-host") || headers.get("host") || "").split(",")[0].trim().toLowerCase();
  if (host.startsWith("localhost") || host.startsWith("127.0.0.1")) {
    return `${headers.get("x-forwarded-proto") || "http"}://${host}`;
  }
  return siteUrl();
}
