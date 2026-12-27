import { useEffect } from "react";
import { SITE_URL } from "@/registry/meta";

const OG_IMAGE = `${SITE_URL}/og-image.png`;
const OG_IMAGE_ALT = "Statecraft: live UI patterns for AI agents";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function setLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra?.type ? `link[rel="${rel}"][type="${extra.type}"]` : `link[rel="${rel}"]`;
  let tag = document.head.querySelector<HTMLLinkElement>(selector);
  if (!tag) {
    tag = document.createElement("link");
    tag.rel = rel;
    document.head.appendChild(tag);
  }
  tag.href = href;
  if (extra) {
    for (const [key, value] of Object.entries(extra)) tag.setAttribute(key, value);
  }
}

function setJsonLd(data: unknown) {
  let tag = document.head.querySelector<HTMLScriptElement>('script[data-statecraft-jsonld="page"]');
  if (!tag) {
    tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.dataset.statecraftJsonld = "page";
    document.head.appendChild(tag);
  }
  tag.textContent = JSON.stringify(data);
}

export function usePageMeta({
  title,
  description,
  path,
  noindex = false,
  jsonLd,
  markdownPath,
  ogType = "website",
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  jsonLd?: unknown;
  markdownPath?: string;
  ogType?: "website" | "article";
}) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:site_name", "Statecraft");
    setMeta("property", "og:type", ogType);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", OG_IMAGE);
    setMeta("property", "og:image:alt", OG_IMAGE_ALT);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:image", OG_IMAGE);
    setMeta("name", "twitter:image:alt", OG_IMAGE_ALT);
    for (const prefix of ["og", "twitter"] as const) {
      setMeta(prefix === "og" ? "property" : "name", `${prefix}:title`, title);
      setMeta(prefix === "og" ? "property" : "name", `${prefix}:description`, description);
    }
    setLink("canonical", url);
    setLink("alternate", `${SITE_URL}/llms.txt`, { type: "text/plain", title: "Statecraft llms.txt" });
    if (markdownPath) setLink("alternate", `${SITE_URL}${markdownPath}`, { type: "text/markdown", title: "Markdown" });
    if (jsonLd) setJsonLd(jsonLd);
  }, [title, description, path, noindex, markdownPath, ogType, JSON.stringify(jsonLd ?? null)]);
}
