#!/usr/bin/env node
/**
 * index.ts — Versión LOCAL (stdio)
 * Para uso del profesor con Claude Desktop
 * Ejecutar: npm run dev
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerTools } from "./tools.js";

const server = new McpServer({ name: "mcp-cfo-ia-demo", version: "1.0.0" });
registerTools(server);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("✅ MCP CFO IA Demo activo (stdio) — Claude Desktop listo");
}

main().catch(err => { console.error("❌ Error:", err); process.exit(1); });
