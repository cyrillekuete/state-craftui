// Shared catalog loader. meta.ts is the source of truth; pattern files supply source and props.
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

export const statecraftRoot = path.resolve(import.meta.dirname, "..");

export const SITE_NAME = "Statecraft";
export const SITE_TITLE = "Statecraft: live UI patterns for AI agents";
export const SITE_DESCRIPTION =
  "Interactive React and shadcn blocks for streaming, tool calls, reasoning, and approvals. Free to copy, built for light and dark mode.";
export const SITE_LICENSE = "MIT";
export const OG_IMAGE_ALT = "Statecraft: live UI patterns for AI agents";
export const SPONSOR_TITLE = "Sponsor Statecraft: reach engineers building AI agents";
export const SPONSOR_DESCRIPTION =
  "Book a native spot in the Statecraft gallery. Category, featured, headline and quarterly sponsorships from $99.";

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

export function patternAnswers(pattern) {
  const when =
    pattern.category === "prompt-input"
      ? `Use ${pattern.name} when an AI product needs a clearer prompt, model, command, or context control.`
      : pattern.category === "streaming-reasoning"
        ? `Use ${pattern.name} when an agent streams tokens, reasoning, or a live plan and the UI must stay stable.`
        : pattern.category === "tool-calls-citations"
          ? `Use ${pattern.name} when an agent calls tools or cites sources and people need to inspect that work.`
          : pattern.category === "approvals-control"
            ? `Use ${pattern.name} when a person must approve, reject, or roll back an agent action.`
            : pattern.category === "multi-agent-artifacts"
              ? `Use ${pattern.name} when several agents, traces, artifacts, or spend signals need a compact status view.`
              : pattern.category === "voice-realtime"
                ? `Use ${pattern.name} when a voice or realtime agent needs a clear turn, transcript, or call summary.`
                : pattern.category === "memory-context"
                  ? `Use ${pattern.name} when an agent needs to remember facts, index sources, switch personas, or pin session context.`
                  : `Use ${pattern.name} when a workflow, canvas, eval, or generative UI needs a compact interactive control.`;
  return {
    what: `${pattern.name} is a free Statecraft pattern in ${pattern.categoryName}. ${pattern.description}`,
    when,
    install: `Install ${pattern.name} with the shadcn CLI: ${pattern.install}. The command adds one React and Tailwind file. Coding agents can also read ${pattern.markdownUrl} or call ${pattern.apiUrl}.`,
  };
}

export function siteFaqs(catalog) {
  return [
    {
      question: "What is Statecraft?",
      answer: `Statecraft is a free gallery and shadcn-compatible registry of ${catalog.patterns.length} live React UI patterns for AI agents, covering prompt input, streaming, tool calls, approvals, multi-agent runs, voice, memory, and workflows.`,
    },
    {
      question: "Are Statecraft patterns free?",
      answer: `Yes. Every Statecraft pattern is free to copy and install. The source is ${SITE_LICENSE} licensed. Sponsorships are optional and do not lock the patterns.`,
    },
    {
      question: "How do I install a Statecraft pattern with shadcn?",
      answer: `Run npx shadcn@latest add ${catalog.url}/r/<slug>.json. Each pattern is one React and Tailwind file. Coding agents can also read ${catalog.url}/llms.txt or call the MCP endpoint at ${catalog.url}/api/mcp.`,
    },
    {
      question: "Do Statecraft patterns support Tailwind and dark mode?",
      answer: "Yes. Patterns are single-file React and Tailwind components built for light and dark mode.",
    },
    {
      question: "How can coding agents find Statecraft patterns?",
      answer: `Agents can read ${catalog.url}/llms.txt and ${catalog.url}/llms-full.txt, query ${catalog.url}/api/patterns, or call list_patterns, search_patterns, and get_pattern at ${catalog.url}/api/mcp.`,
    },
  ];
}

export function patternMarkdown(pattern) {
  const props = pattern.props
    .map((prop) => `- \`${prop.name}\`: \`${prop.type}\`${prop.required ? " (required)" : " (optional)"} — ${prop.description}`)
    .join("\n");
  const answers = patternAnswers(pattern);
  return `# ${pattern.name}

> ${pattern.description}

- **Slug:** \`${pattern.slug}\`
- **Category:** ${pattern.categoryName} (\`${pattern.category}\`)
- **Docs:** ${pattern.url}
- **Markdown:** ${pattern.markdownUrl}
- **Registry JSON:** ${pattern.registryUrl}
- **Install:** \`${pattern.install}\`
- **License:** ${SITE_LICENSE}
- **Price:** Free
- **Dependencies:** ${pattern.dependencies.join(", ") || "none"}

## What is ${pattern.name}?

${answers.what}

## When to use it

${answers.when}

## How to install it with shadcn/CLI

${answers.install}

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

Statecraft is a free gallery and shadcn registry of ${catalog.patterns.length} live React UI patterns for AI agents. Patterns are ${SITE_LICENSE} licensed, free to copy, and built with React and Tailwind for light and dark mode.

- Site: ${catalog.url}
- llms.txt: ${catalog.url}/llms.txt
- Full reference: ${catalog.url}/llms-full.txt
- Catalog API: ${catalog.url}/api/patterns
- MCP: ${catalog.url}/api/mcp
- Registry: ${catalog.url}/r/index.json
- License: ${SITE_LICENSE}
- Price: Free

## Questions

${siteFaqs(catalog).map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n")}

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

Statecraft is a shadcn-compatible registry of ${catalog.patterns.length} single-file React patterns. Patterns are free, ${SITE_LICENSE} licensed, and built with React and Tailwind for light and dark mode. Fetch this file for the index, [llms-full.txt](${catalog.url}/llms-full.txt) for props, states, and source, or query the catalog API.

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
- License: ${SITE_LICENSE}
- Price: Free

## Questions

${siteFaqs(catalog).map((faq) => `- ${faq.question} ${faq.answer}`).join("\n")}

${sections.join("\n\n")}
`;
}

export function llmsFullTxt(catalog) {
  const body = catalog.patterns.map((pattern) => patternMarkdown(pattern)).join("\n---\n\n");
  return `# ${catalog.name} — full reference

> ${catalog.description}

This file is generated from \`src/registry/meta.ts\` and the pattern sources. It lists every pattern with states, props, install commands, and source. Statecraft patterns are free, ${SITE_LICENSE} licensed, and built with React and Tailwind for light and dark mode.

- Concise index: ${catalog.url}/llms.txt
- Catalog API: ${catalog.url}/api/patterns
- MCP: ${catalog.url}/api/mcp
- License: ${SITE_LICENSE}
- Price: Free

## Questions

${siteFaqs(catalog).map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n")}

${body}
`;
}

export function catalogLastmod() {
  return statSync(path.join(statecraftRoot, "src/registry/meta.ts")).mtime.toISOString().slice(0, 10);
}

export function sitemapXml(catalog) {
  const lastmod = catalogLastmod();
  const urls = [
    { loc: `${catalog.url}/`, changefreq: "weekly", priority: "1.0" },
    { loc: `${catalog.url}/sponsor`, changefreq: "weekly", priority: "0.6" },
    { loc: `${catalog.url}/llms.txt`, changefreq: "weekly", priority: "0.8" },
    { loc: `${catalog.url}/llms-full.txt`, changefreq: "weekly", priority: "0.7" },
    { loc: `${catalog.url}/index.md`, changefreq: "weekly", priority: "0.5" },
    { loc: `${catalog.url}/r/index.json`, changefreq: "weekly", priority: "0.7" },
    ...catalog.categories.map((category) => ({
      loc: `${catalog.url}/?category=${category.slug}`,
      changefreq: "weekly",
      priority: "0.7",
    })),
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
    <lastmod>${lastmod}</lastmod>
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
  const faqs = siteFaqs(catalog)
    .map((faq) => `<section><h3>${faq.question}</h3><p>${faq.answer}</p></section>`)
    .join("\n");
  const categories = catalog.categories
    .map((category) => `<li><a href="/?category=${category.slug}">${category.name}</a></li>`)
    .join("\n");
  return `<div id="ssr-fallback">
  <header>
    <p>Statecraft</p>
    <h1>Live UI patterns for AI agents.</h1>
    <p>${catalog.description}</p>
  </header>
  <nav aria-label="Categories">
    <ul>
${categories}
    </ul>
  </nav>
  <main>
    <h2>Patterns</h2>
    <ul>
${items}
    </ul>
    <h2>Questions</h2>
${faqs}
    <p><a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a> · <a href="/r/index.json">registry</a> · <a href="/api/patterns">catalog API</a></p>
  </main>
</div>`;
}

export function homeJsonLd(catalog) {
  const faqs = siteFaqs(catalog);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: catalog.name,
        url: catalog.url,
        description: catalog.description,
        publisher: { "@type": "Organization", name: catalog.name, url: catalog.url },
        potentialAction: {
          "@type": "SearchAction",
          target: `${catalog.url}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: catalog.name,
        url: catalog.url,
        description: catalog.description,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        license: `https://opensource.org/licenses/${SITE_LICENSE}`,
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
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

export function sponsorJsonLd(catalog) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: SPONSOR_TITLE,
    description: SPONSOR_DESCRIPTION,
    url: `${catalog.url}/sponsor`,
    isPartOf: { "@type": "WebSite", name: catalog.name, url: catalog.url },
  };
}

export function patternJsonLd(pattern, catalog) {
  const answers = patternAnswers(pattern);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: pattern.name,
        description: pattern.description,
        url: pattern.url,
        programmingLanguage: "TypeScript",
        runtimePlatform: "React",
        codeSampleType: "full",
        license: `https://opensource.org/licenses/${SITE_LICENSE}`,
        isPartOf: { "@type": "CollectionPage", name: catalog.name, url: catalog.url },
      },
      {
        "@type": "TechArticle",
        headline: pattern.name,
        description: pattern.description,
        url: pattern.url,
        author: { "@type": "Organization", name: catalog.name },
        about: answers.what,
      },
      {
        "@type": "HowTo",
        name: `Install ${pattern.name} with shadcn`,
        description: answers.install,
        step: [
          { "@type": "HowToStep", position: 1, name: "Run the shadcn install command", text: pattern.install },
          { "@type": "HowToStep", position: 2, name: "Import the component", text: `Import the default export from components/statecraft/${pattern.slug}.tsx.` },
          { "@type": "HowToStep", position: 3, name: "Wire live agent state", text: "Replace the demo data with live agent output and map run status onto the optional state prop when the pattern accepts one." },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Patterns", item: `${catalog.url}/` },
          { "@type": "ListItem", position: 2, name: pattern.categoryName, item: `${catalog.url}/?category=${pattern.category}` },
          { "@type": "ListItem", position: 3, name: pattern.name, item: pattern.url },
        ],
      },
    ],
  };
}

export function seoFacts(catalog) {
  return {
    name: catalog.name,
    title: SITE_TITLE,
    description: catalog.description,
    license: SITE_LICENSE,
    ogImage: `${catalog.url}/og-image.png`,
    ogImageAlt: OG_IMAGE_ALT,
    faqs: siteFaqs(catalog),
    homeJsonLd: homeJsonLd(catalog),
    sponsor: {
      title: SPONSOR_TITLE,
      description: SPONSOR_DESCRIPTION,
      jsonLd: sponsorJsonLd(catalog),
    },
    patterns: Object.fromEntries(
      catalog.patterns.map((pattern) => [
        pattern.slug,
        {
          title: `${pattern.name}: React UI for AI agents | Statecraft`,
          description: `${pattern.description} Free single-file React and Tailwind component with a shadcn install command.`,
          answers: patternAnswers(pattern),
          jsonLd: patternJsonLd(pattern, catalog),
        },
      ]),
    ),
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
