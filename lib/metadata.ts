import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/site-url";

export function buildMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: getSiteUrl(),
      siteName: siteConfig.name,
      type: "website",
    },
  };
}
