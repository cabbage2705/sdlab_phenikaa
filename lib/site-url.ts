import { siteConfig } from "@/data/site";

export function getSiteUrl() {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL ??
    siteConfig.siteUrl;

  const withProtocol = candidate.startsWith("http") ? candidate : `https://${candidate}`;
  return withProtocol.replace(/\/$/, "");
}
