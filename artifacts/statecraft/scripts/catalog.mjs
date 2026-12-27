// Shared catalog loader. meta.ts is the source of truth; pattern files supply source and props.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export const statecraftRoot = path.resolve(import.meta.dirname, "..");

export const SITE_NAME = "Statecraft";
export const SITE_DESCRIPTION =
  "Interactive React and shadcn blocks for streaming, tool calls, reasoning, and approvals. Free to copy, built for light and dark mode.";

export function siteUrl() {
  return (process.env.VITE_SITE_URL || process.env.PUBLIC_SITE_URL || "https://statecraft.dev").replace(/\/$/, "");
}

function parseExportedArray(source, name) {
  const match = source.match(new RegExp(`export const ${name}[^=]*= (\\[[\\s\\S]*?\\n\\])`));
  if (!match) throw new Error(`Could not parse export const ${name} from meta.ts`);
  return JSON.parse(match[1]);
}

function pascal(slug) {
  return slug.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("");
}

function extractDependencies(content) {
  return ["motion", "lucide-react"].filter((dep) => new RegExp(`from ["']${dep}[/"']`).test(content));
}

function extractProps(content, states) {
  const signature = content.match(/export default function \w+\(([\s\S]*?)\)\s*\{/)?.[1] ?? "";
  const acceptsState = /\bstate\b/.test(signature);
  if (!acceptsState) {
    return [
      {
        name: "none",
        type: "—",
        required: false,
        description: "This pattern owns its own interactive state. No props are required.",
      },
    ];
  }
  const union = states.map((state) => `"${state}"`).join(" | ");
  return [
    {
      name: "state",
      type: `${union} | undefined`,
      required: false,
      description:
        "Pins the demo to one state. Omit it to autoplay the full simulation. In a live app, map your agent run status onto this prop.",
    },
  ];
}

export function loadCatalog() {
  const meta = readFileSync(path.join(statecraftRoot, "src/registry/meta.ts"), "utf8");
  const categories = parseExportedArray(meta, "categories");
  const patterns = parseExportedArray(meta, "patterns");
  const site = siteUrl();
  const categoryName = Object.fromEntries(categories.map((category) => [category.slug, category.name]));

  const items = patterns.map((pattern) => {
    const file = path.join(statecraftRoot, "src/registry/patterns", `${pattern.slug}.tsx`);
    if (!existsSync(file)) throw new Error(`Missing pattern source: ${pattern.slug}`);
    const source = readFileSync(file, "utf8");
    const category = categoryName[pattern.category] ?? pattern.category;
    return {
      slug: pattern.slug,
      name: pattern.name,
      category: pattern.category,
      categoryName: category,
      states: pattern.states,
      description: pattern.description,
      component: pascal(pattern.slug),
      dependencies: extractDependencies(source),
      props: extractProps(source, pattern.states),
      source,
      url: `${site}/patterns/${pattern.slug}`,
      markdownUrl: `${site}/patterns/${pattern.slug}.md`,
      registryUrl: `${site}/r/${pattern.slug}.json`,
      apiUrl: `${site}/api/patterns/${pattern.slug}`,
      install: `npx shadcn@latest add ${site}/r/${pattern.slug}.json`,
    };
  });

  return {
    name: SITE_NAME,
    url: site,
    description: SITE_DESCRIPTION,
    categories,
    patterns: items,
  };
}

export function publicPattern(pattern, { includeSource = false } = {}) {
  const { source, ...rest } = pattern;
  return includeSource ? { ...rest, source } : rest;
}

export function searchPatterns(catalog, { q, category } = {}) {
  const query = (q ?? "").trim().toLowerCase();
  return catalog.patterns.filter((pattern) => {
    if (category && pattern.category !== category) return false;
    if (!query) return true;
    const haystack = [pattern.slug, pattern.name, pattern.description, pattern.category, pattern.categoryName]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function registryItem(pattern) {
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: pattern.slug,
    type: "registry:component",
    title: pattern.name,
    description: pattern.description,
    dependencies: pattern.dependencies,
    files: [
      {
        path: `registry/statecraft/${pattern.slug}.tsx`,
        type: "registry:component",
        target: `components/statecraft/${pattern.slug}.tsx`,
        content: pattern.source,
      },
    ],
    categories: [pattern.category],
    meta: {
      category: pattern.categoryName,
      states: pattern.states,
      docs: pattern.url,
      markdown: pattern.markdownUrl,
    },
  };
}

export function registryIndex(catalog) {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "statecraft",
    homepage: catalog.url,
    items: catalog.patterns.map((pattern) => ({
      name: pattern.slug,
      type: "registry:component",
      title: pattern.name,
      description: pattern.description,
      dependencies: pattern.dependencies,
      categories: [pattern.category],
      files: [
        {
          path: `registry/statecraft/${pattern.slug}.tsx`,
          type: "registry:component",
          target: `components/statecraft/${pattern.slug}.tsx`,
        },
      ],
    })),
  };
}

export function patternMarkdown(pattern) {
  const props = pattern.props
    .map((prop) => `- \`${prop.name}\`: \`${prop.type}\`${prop.required ? " (required)" : " (optional)"} — ${prop.description}`)
    .join("\n");
  return `# ${pattern.name}

> ${pattern.description}

- **Slug:** \`${pattern.slug}\`
- **Category:** ${pattern.categoryName} (\`${pattern.category}\`)
- **Docs:** ${pattern.url}
- **Markdown:** ${pattern.markdownUrl}
- **Registry JSON:** ${pattern.registryUrl}
- **Install:** \`${pattern.install}\`
- **Dependencies:** ${pattern.dependencies.join(", ") || "none"}

## States

${pattern.states.map((state) => `- \`${state}\``).join("\n")}

## Props

${props}

## Usage

1. Install the pattern with the shadcn CLI command above.
2. Import the default export from \`@/components/statecraft/${pattern.slug}\`.
3. ${
    pattern.props[0]?.name === "state"
      ? `Pass \`state\` from your agent run (\`${pattern.states.join("` | `")}\`), or omit it to autoplay the demo.`
      : "Render the component and lift any selection it owns into your app state."
  }
4. Replace the demo data in the file with live messages, tool calls, or citations.

## Source

\`\`\`tsx
${pattern.source.trimEnd()}
\`\`\`
`;
}

export function homeMarkdown(catalog) {
  const sections = catalog.categories.map((category) => {
    const lines = catalog.patterns
      .filter((pattern) => pattern.category === category.slug)
      .map((pattern) => `- [${pattern.name}](${pattern.markdownUrl}): ${pattern.description}`);
    return `## ${category.name}\n\n${lines.join("\n")}`;
  });
  return `# ${catalog.name}

> ${catalog.description}

Statecraft is a free gallery and shadcn registry of ${catalog.patterns.length} live React UI patterns for AI agents.

- Site: ${catalog.url}
- llms.txt: ${catalog.url}/llms.txt
- Full reference: ${catalog.url}/llms-full.txt
- Catalog API: ${catalog.url}/api/patterns
- MCP: ${catalog.url}/api/mcp
- Registry: ${catalog.url}/r/index.json

${sections.join("\n\n")}
`;
}

export function llmsTxt(catalog) {
  const sections = catalog.categories.map((category) => {
    const lines = catalog.patterns
      .filter((pattern) => pattern.category === category.slug)
      .map(
        (pattern) =>
          `- [${pattern.name}](${pattern.url}): ${pattern.description}\n  Install: ${pattern.install}\n  Markdown: ${pattern.markdownUrl}`,
      );
    return `## ${category.name}\n\n${lines.join("\n")}`;
  });

  return `# ${catalog.name}

> Live React UI patterns for AI agents: streaming, tool calls, reasoning and approvals. Free to copy, light and dark.

Statecraft is a shadcn-compatible registry of ${catalog.patterns.length} single-file React patterns. Fetch this file for the index, [llms-full.txt](${catalog.url}/llms-full.txt) for props, states, and source, or query the catalog API.

## Install

- Registry index: ${catalog.url}/r/index.json
- Pattern JSON: ${catalog.url}/r/<slug>.json
- CLI: \`npx shadcn@latest add ${catalog.url}/r/<slug>.json\`
- Namespaced config: \`"@statecraft": "${catalog.url}/r/{name}.json"\`

## For agents

- Full Markdown reference: ${catalog.url}/llms-full.txt
- Pattern Markdown: ${catalog.url}/patterns/<slug>.md
- Catalog API: ${catalog.url}/api/patterns?q=&category=
- Pattern API: ${catalog.url}/api/patterns/<slug>
- MCP (JSON-RPC / Streamable HTTP): ${catalog.url}/api/mcp
- Sitemap: ${catalog.url}/sitemap.xml

${sections.join("\n\n")}
`;
}

export function llmsFullTxt(catalog) {
  const body = catalog.patterns.map((pattern) => patternMarkdown(pattern)).join("\n---\n\n");
  return `# ${catalog.name} — full reference

> ${catalog.description}

This file is generated from \`src/registry/meta.ts\` and the pattern sources. It lists every pattern with states, props, install commands, and source.

- Concise index: ${catalog.url}/llms.txt
- Catalog API: ${catalog.url}/api/patterns
- MCP: ${catalog.url}/api/mcp

${body}
`;
}

export function sitemapXml(catalog) {
  const urls = [
    { loc: `${catalog.url}/`, changefreq: "weekly", priority: "1.0" },
    { loc: `${catalog.url}/sponsor`, changefreq: "weekly", priority: "0.6" },
    { loc: `${catalog.url}/llms.txt`, changefreq: "weekly", priority: "0.8" },
    { loc: `${catalog.url}/llms-full.txt`, changefreq: "weekly", priority: "0.7" },
    { loc: `${catalog.url}/r/index.json`, changefreq: "weekly", priority: "0.7" },
    ...catalog.patterns.flatMap((pattern) => [
      { loc: pattern.url, changefreq: "weekly", priority: "0.9" },
      { loc: pattern.markdownUrl, changefreq: "weekly", priority: "0.5" },
      { loc: pattern.registryUrl, changefreq: "weekly", priority: "0.6" },
    ]),
  ];
  const body = urls
    .map(
      (url) => `  <url>
    <loc>${url.loc}</loc>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

export function robotsTxt(catalog) {
  const agents = [
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "ClaudeBot",
    "Claude-Web",
    "PerplexityBot",
    "Google-Extended",
    "Googlebot",
    "anthropic-ai",
    "Applebot-Extended",
  ];
  const blocks = agents
    .map(
      (agent) => `User-agent: ${agent}
Allow: /
Disallow: /admin
`,
    )
    .join("\n");
  return `User-agent: *
Allow: /
Disallow: /admin
Disallow: /sponsor/success

${blocks}
Sitemap: ${catalog.url}/sitemap.xml
# LLM index: ${catalog.url}/llms.txt
# Full LLM reference: ${catalog.url}/llms-full.txt
`;
}

export function fallbackHtml(catalog) {
  const items = catalog.patterns
    .map(
      (pattern) =>
        `<li><a href="/patterns/${pattern.slug}">${pattern.name}</a> — ${pattern.description} <code>${pattern.install}</code></li>`,
    )
    .join("\n");
  return `<div id="ssr-fallback">
  <header>
    <p>Statecraft</p>
    <h1>Live UI patterns for AI agents.</h1>
    <p>${catalog.description}</p>
  </header>
  <main>
    <h2>Patterns</h2>
    <ul>
${items}
    </ul>
    <p><a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a> · <a href="/r/index.json">registry</a> · <a href="/api/patterns">catalog API</a></p>
  </main>
</div>`;
}

export function homeJsonLd(catalog) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: catalog.name,
        url: catalog.url,
        description: catalog.description,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "CollectionPage",
        name: `${catalog.name} patterns`,
        url: catalog.url,
        description: catalog.description,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: catalog.patterns.length,
          itemListElement: catalog.patterns.map((pattern, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: pattern.url,
            name: pattern.name,
            description: pattern.description,
          })),
        },
      },
    ],
  };
}

export function patternJsonLd(pattern, catalog) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: pattern.name,
    description: pattern.description,
    url: pattern.url,
    programmingLanguage: "TypeScript",
    runtimePlatform: "React",
    codeSampleType: "full",
    isPartOf: { "@type": "CollectionPage", name: catalog.name, url: catalog.url },
  };
}

export function apiCatalog(catalog) {
  return {
    name: catalog.name,
    url: catalog.url,
    description: catalog.description,
    generatedFrom: "artifacts/statecraft/src/registry/meta.ts",
    categories: catalog.categories,
    patterns: catalog.patterns.map((pattern) => publicPattern(pattern, { includeSource: true })),
  };
}
