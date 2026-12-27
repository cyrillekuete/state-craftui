import catalogJson from "../generated/catalog.json";

export interface PatternProp {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

export interface CatalogPattern {
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  states: string[];
  description: string;
  component: string;
  dependencies: string[];
  props: PatternProp[];
  source: string;
  url: string;
  markdownUrl: string;
  registryUrl: string;
  apiUrl: string;
  install: string;
}

export interface PatternCatalog {
  name: string;
  url: string;
  description: string;
  generatedFrom: string;
  categories: { slug: string; name: string }[];
  patterns: CatalogPattern[];
}

export const catalog = catalogJson as PatternCatalog;

export function publicPattern(pattern: CatalogPattern, includeSource = false) {
  const { source, ...rest } = pattern;
  return includeSource ? { ...rest, source } : rest;
}

export function findPattern(slug: string) {
  return catalog.patterns.find((pattern) => pattern.slug === slug);
}

export function searchPatterns(query?: string, category?: string) {
  const q = (query ?? "").trim().toLowerCase();
  return catalog.patterns.filter((pattern) => {
    if (category && pattern.category !== category) return false;
    if (!q) return true;
    return [pattern.slug, pattern.name, pattern.description, pattern.category, pattern.categoryName]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}

export function patternMarkdown(pattern: CatalogPattern) {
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
- **License:** MIT
- **Price:** Free
- **Dependencies:** ${pattern.dependencies.join(", ") || "none"}

## What is ${pattern.name}?

${pattern.name} is a free Statecraft pattern in ${pattern.categoryName}. ${pattern.description}

## How to install it with shadcn/CLI

Install ${pattern.name} with the shadcn CLI: ${pattern.install}. The command adds one React and Tailwind file.

## States

${pattern.states.map((state) => `- \`${state}\``).join("\n")}

## Props

${props}

## Usage

1. Install with \`${pattern.install}\`.
2. Import the default export from \`@/components/statecraft/${pattern.slug}\`.
3. ${
    pattern.props[0]?.name === "state"
      ? `Pass \`state\` from your agent run, or omit it to autoplay the demo.`
      : "Render the component and lift any selection it owns into your app state."
  }
4. Replace the demo data with live agent output.

## Source

\`\`\`tsx
${pattern.source.trimEnd()}
\`\`\`
`;
}

export function registryItem(pattern: CatalogPattern) {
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

export function registryIndex() {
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

export function wantsMarkdown(accept: string | undefined) {
  return /\btext\/markdown\b/i.test(accept ?? "") || /\btext\/x-markdown\b/i.test(accept ?? "");
}
