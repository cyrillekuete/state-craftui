import { Router, type IRouter, type Request, type Response } from "express";
import {
  catalog,
  findPattern,
  publicPattern,
  searchPatterns,
} from "../lib/patternCatalog";

const router: IRouter = Router();

const PROTOCOL_VERSION = "2025-03-26";

const tools = [
  {
    name: "list_patterns",
    description: "List Statecraft UI patterns, optionally filtered by category slug.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Category slug such as prompt-input, streaming-reasoning, or voice-realtime.",
        },
      },
    },
  },
  {
    name: "search_patterns",
    description: "Search Statecraft patterns by name, slug, description, or category.",
    inputSchema: {
      type: "object",
      properties: {
        q: { type: "string", description: "Free-text query." },
        category: { type: "string", description: "Optional category slug filter." },
      },
      required: ["q"],
    },
  },
  {
    name: "get_pattern",
    description: "Get one Statecraft pattern, including props, states, install command, and source.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Pattern slug, for example action-approval-card." },
      },
      required: ["slug"],
    },
  },
];

function rpcResult(id: unknown, result: unknown) {
  return { jsonrpc: "2.0", id, result };
}

function rpcError(id: unknown, code: number, message: string) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function textResult(data: unknown) {
  return {
    content: [{ type: "text", text: typeof data === "string" ? data : JSON.stringify(data, null, 2) }],
  };
}

function callTool(name: string, args: Record<string, unknown>) {
  if (name === "list_patterns") {
    const category = typeof args.category === "string" ? args.category : undefined;
    return textResult({
      categories: catalog.categories,
      patterns: searchPatterns(undefined, category).map((pattern) => publicPattern(pattern)),
    });
  }
  if (name === "search_patterns") {
    const q = typeof args.q === "string" ? args.q : "";
    const category = typeof args.category === "string" ? args.category : undefined;
    return textResult({
      query: q,
      patterns: searchPatterns(q, category).map((pattern) => publicPattern(pattern)),
    });
  }
  if (name === "get_pattern") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const pattern = findPattern(slug);
    if (!pattern) return { ...textResult({ error: `Unknown pattern: ${slug}` }), isError: true };
    return textResult(publicPattern(pattern, true));
  }
  return null;
}

function handleRpc(message: { jsonrpc?: string; id?: unknown; method?: string; params?: Record<string, unknown> }) {
  const { id, method, params } = message;
  if (method === "initialize") {
    return rpcResult(id, {
      protocolVersion: PROTOCOL_VERSION,
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: "statecraft", version: "1.0.0" },
      instructions:
        "Statecraft is a read-only catalog of React UI patterns for AI agents. Use list_patterns, search_patterns, and get_pattern. Install with the shadcn command returned on each pattern.",
    });
  }
  if (method === "notifications/initialized" || method === "initialized") return null;
  if (method === "ping") return rpcResult(id, {});
  if (method === "tools/list") return rpcResult(id, { tools });
  if (method === "tools/call") {
    const name = typeof params?.name === "string" ? params.name : "";
    const args = (params?.arguments ?? {}) as Record<string, unknown>;
    const result = callTool(name, args);
    if (!result) return rpcError(id, -32601, `Unknown tool: ${name}`);
    return rpcResult(id, result);
  }
  if (id === undefined) return null;
  return rpcError(id, -32601, `Method not found: ${method ?? ""}`);
}

function sendMcp(res: Response, payload: unknown) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id");
  res.setHeader("MCP-Protocol-Version", PROTOCOL_VERSION);
  res.json(payload);
}

router.options("/mcp", (_req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id");
  res.status(204).end();
});

router.get("/mcp", (_req, res) => {
  sendMcp(res, {
    name: "statecraft",
    transport: "streamable-http",
    protocol: "json-rpc",
    endpoint: "/api/mcp",
    tools: tools.map((tool) => tool.name),
    docs: `${catalog.url}/llms.txt`,
  });
});

router.post("/mcp", (req: Request, res: Response) => {
  const body = req.body;
  if (Array.isArray(body)) {
    const replies = body.map((message) => handleRpc(message)).filter(Boolean);
    if (replies.length === 0) {
      res.status(202).end();
      return;
    }
    sendMcp(res, replies);
    return;
  }
  if (!body || typeof body !== "object") {
    sendMcp(res, rpcError(null, -32700, "Parse error"));
    return;
  }
  const reply = handleRpc(body);
  if (!reply) {
    res.status(202).end();
    return;
  }
  sendMcp(res, reply);
});

export default router;
