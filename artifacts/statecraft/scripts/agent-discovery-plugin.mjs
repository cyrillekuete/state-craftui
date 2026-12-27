// Vite plugin: crawlable HTML fallback, Markdown negotiation, and CORS on registry files.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fallbackHtml, homeJsonLd, homeMarkdown, loadCatalog, patternMarkdown } from "./catalog.mjs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "*",
};

function wantsMarkdown(req) {
  const accept = String(req.headers.accept ?? "");
  return /\btext\/markdown\b/i.test(accept) || /\btext\/x-markdown\b/i.test(accept);
}

function send(res, status, body, headers) {
  res.statusCode = status;
  for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
  res.end(body);
}

function applyCors(res) {
  for (const [key, value] of Object.entries(CORS)) res.setHeader(key, value);
}

function attach(server, catalog, publicDir, distDir) {
  server.middlewares.use((req, res, next) => {
    const url = new URL(req.url ?? "/", "http://statecraft.local");
    const pathname = decodeURIComponent(url.pathname);

    if (pathname.startsWith("/r/") || pathname === "/llms.txt" || pathname === "/llms-full.txt" || pathname === "/catalog.json") {
      applyCors(res);
      if (req.method === "OPTIONS") {
        res.statusCode = 204;
        res.end();
        return;
      }
    }

    if (req.method !== "GET" && req.method !== "HEAD") return next();

    if (wantsMarkdown(req)) {
      if (pathname === "/" || pathname === "/index.html") {
        send(res, 200, homeMarkdown(catalog), { "Content-Type": "text/markdown; charset=utf-8", ...CORS });
        return;
      }
      const patternMatch = pathname.match(/^\/patterns\/([^/]+?)(?:\.md)?$/);
      if (patternMatch) {
        const pattern = catalog.patterns.find((item) => item.slug === patternMatch[1]);
        if (!pattern) {
          send(res, 404, "Pattern not found\n", { "Content-Type": "text/plain; charset=utf-8" });
          return;
        }
        send(res, 200, patternMarkdown(pattern), { "Content-Type": "text/markdown; charset=utf-8", ...CORS });
        return;
      }
    }

    if (pathname.endsWith(".md")) {
      const file = path.join(publicDir, pathname);
      if (existsSync(file)) {
        applyCors(res);
        res.setHeader("Content-Type", "text/markdown; charset=utf-8");
      }
    }

    const patternRoute = pathname.match(/^\/patterns\/([^/]+)$/);
    if (distDir && patternRoute) {
      const file = path.join(distDir, "patterns", patternRoute[1], "index.html");
      if (existsSync(file)) {
        send(res, 200, readFileSync(file), { "Content-Type": "text/html; charset=utf-8" });
        return;
      }
    }

    if (distDir && (pathname === "/sponsor" || pathname === "/sponsor/")) {
      const file = path.join(distDir, "sponsor", "index.html");
      if (existsSync(file)) {
        send(res, 200, readFileSync(file), { "Content-Type": "text/html; charset=utf-8" });
        return;
      }
    }

    next();
  });
}

export function agentDiscoveryPlugin() {
  let catalog = loadCatalog();
  const publicDir = path.resolve(import.meta.dirname, "../public");

  return {
    name: "statecraft-agent-discovery",
    transformIndexHtml(html) {
      catalog = loadCatalog();
      const jsonLd = JSON.stringify(homeJsonLd(catalog));
      return html
        .replace("<!--statecraft-jsonld-->", `<script type="application/ld+json">${jsonLd}</script>`)
        .replace("<!--statecraft-fallback-->", fallbackHtml(catalog))
        .replace(
          "<!--statecraft-pattern-count-->",
          String(catalog.patterns.length),
        );
    },
    configureServer(server) {
      attach(server, catalog, publicDir);
    },
    configurePreviewServer(server) {
      attach(server, catalog, publicDir, path.resolve(import.meta.dirname, "../dist/public"));
    },
  };
}
