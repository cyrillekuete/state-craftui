// After the Vite build, write crawlable HTML for the home page, sponsor page, and every pattern route.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  fallbackHtml,
  homeJsonLd,
  loadCatalog,
  patternAnswers,
  patternJsonLd,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SPONSOR_DESCRIPTION,
  SPONSOR_TITLE,
  sponsorJsonLd,
  statecraftRoot,
} from "./catalog.mjs";

const catalog = loadCatalog();
const dist = path.join(statecraftRoot, "dist/public");
const indexPath = path.join(dist, "index.html");
const shell = readFileSync(indexPath, "utf8");

function replaceTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function applyMeta(html, { title, description, canonical, jsonLd, fallback, markdownHref, ogType = "website" }) {
  let next = html;
  next = replaceTag(next, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  next = replaceTag(next, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`);
  next = replaceTag(next, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`);
  next = replaceTag(next, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`);
  next = replaceTag(next, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`);
  next = replaceTag(next, /<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${ogType}" />`);
  next = replaceTag(next, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`);
  next = replaceTag(next, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`);
  if (next.includes('rel="canonical"')) {
    next = next.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`);
  } else {
    next = next.replace("</head>", `    <link rel="canonical" href="${canonical}" />\n  </head>`);
  }
  if (markdownHref) {
    next = next.replace(
      /<link rel="alternate" type="text\/markdown" href="[^"]*" title="[^"]*" \/>/,
      `<link rel="alternate" type="text/markdown" href="${markdownHref}" title="Markdown" />`,
    );
  }
  next = next.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`);
  const start = next.indexOf('<div id="ssr-fallback">');
  const end = next.indexOf('document.getElementById("ssr-fallback")');
  if (start !== -1 && end !== -1) {
    const scriptStart = next.lastIndexOf("<script>", end);
    next = `${next.slice(0, start)}${fallback}\n    ${next.slice(scriptStart)}`;
  }
  return next;
}

writeFileSync(
  indexPath,
  applyMeta(shell, {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    canonical: `${catalog.url}/`,
    jsonLd: homeJsonLd(catalog),
    fallback: fallbackHtml(catalog),
    markdownHref: "/index.md",
  }),
);

const sponsorDir = path.join(dist, "sponsor");
mkdirSync(sponsorDir, { recursive: true });
writeFileSync(
  path.join(sponsorDir, "index.html"),
  applyMeta(shell, {
    title: SPONSOR_TITLE,
    description: SPONSOR_DESCRIPTION,
    canonical: `${catalog.url}/sponsor`,
    jsonLd: sponsorJsonLd(catalog),
    fallback: `<div id="ssr-fallback">
  <header>
    <p>Statecraft</p>
    <h1>Sponsor Statecraft</h1>
    <p>${SPONSOR_DESCRIPTION}</p>
  </header>
  <main>
    <p>Category, featured, headline, and quarterly spots put a product in front of engineers shipping AI apps. Patterns themselves stay free to copy.</p>
    <p><a href="/">Back to patterns</a></p>
  </main>
</div>`,
    markdownHref: "/index.md",
  }),
);

for (const pattern of catalog.patterns) {
  const dir = path.join(dist, "patterns", pattern.slug);
  mkdirSync(dir, { recursive: true });
  const title = `${pattern.name}: React UI for AI agents | Statecraft`;
  const description = `${pattern.description} Free single-file React and Tailwind component with a shadcn install command.`;
  const answers = patternAnswers(pattern);
  const fallback = `<div id="ssr-fallback">
  <nav aria-label="Breadcrumb"><a href="/">Patterns</a> / <a href="/?category=${pattern.category}">${pattern.categoryName}</a> / ${pattern.name}</nav>
  <main>
    <h1>${pattern.name}</h1>
    <p>${pattern.description}</p>
    <h2>What is ${pattern.name}?</h2>
    <p>${answers.what}</p>
    <h2>When to use it</h2>
    <p>${answers.when}</p>
    <h2>How to install it with shadcn/CLI</h2>
    <p>${answers.install}</p>
    <p>Category: ${pattern.categoryName}</p>
    <p>States: ${pattern.states.join(", ")}</p>
    <p>Install: <code>${pattern.install}</code></p>
    <p><a href="${pattern.markdownUrl}">Markdown</a> · <a href="${pattern.registryUrl}">Registry JSON</a> · <a href="/llms.txt">llms.txt</a></p>
  </main>
</div>`;
  writeFileSync(
    path.join(dir, "index.html"),
    applyMeta(shell, {
      title,
      description,
      canonical: pattern.url,
      jsonLd: patternJsonLd(pattern, catalog),
      fallback,
      markdownHref: `/patterns/${pattern.slug}.md`,
      ogType: "article",
    }),
  );
}

console.log(`Prerendered home, sponsor, and ${catalog.patterns.length} pattern pages`);
