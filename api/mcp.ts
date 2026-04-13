/**
 * api/mcp.ts — Versión VERCEL (Streamable HTTP)
 * Para alumnos remotos — URL pública permanente
 *
 * Endpoint: https://TU-PROYECTO.vercel.app/api/mcp
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { registerTools } from "../src/tools.js";
import type { IncomingMessage, ServerResponse } from "http";

// Vercel reutiliza instancias — mapa de sesiones en memoria
const sessions = new Map<string, StreamableHTTPServerTransport>();

function createServer() {
  const server = new McpServer({ name: "mcp-cfo-ia-demo", version: "1.0.0" });
  registerTools(server);
  return server;
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  // CORS — permite conexión desde cualquier cliente MCP
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, mcp-session-id");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    const sessionId = (req.headers["mcp-session-id"] as string) || null;

    // GET — SSE stream (inicialización de sesión)
    if (req.method === "GET") {
      const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: () => crypto.randomUUID() });
      const server = createServer();
      await server.connect(transport);
      await transport.handleRequest(req, res);
      return;
    }

    // POST — mensajes JSON-RPC
    if (req.method === "POST") {
      let transport: StreamableHTTPServerTransport;

      if (sessionId && sessions.has(sessionId)) {
        transport = sessions.get(sessionId)!;
      } else {
        transport = new StreamableHTTPServerTransport({
          sessionIdGenerator: () => crypto.randomUUID(),
          onsessioninitialized: (id) => sessions.set(id, transport),
        });
        const server = createServer();
        await server.connect(transport);
      }

      await transport.handleRequest(req, res);
      return;
    }

    // DELETE — cerrar sesión
    if (req.method === "DELETE" && sessionId && sessions.has(sessionId)) {
      const transport = sessions.get(sessionId)!;
      await transport.close();
      sessions.delete(sessionId);
      res.writeHead(204);
      res.end();
      return;
    }

    res.writeHead(405);
    res.end("Method not allowed");

  } catch (err) {
    console.error("MCP handler error:", err);
    res.writeHead(500);
    res.end("Internal server error");
  }
}
