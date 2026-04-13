/**
 * tools.ts — Registro de herramientas MCP compartidas
 * Funciona tanto para stdio (local) como HTTP (Vercel)
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { PRECIOS_ATUN, RATIOS, ALERTAS_RASFF, EMBARQUES } from "./data.js";

export function registerTools(server: McpServer) {

  // ── TOOL 1: Precio del atún ──────────────────────────────────
  server.tool(
    "get_precio_atun",
    "Consulta el precio spot internacional del atún por especie. Fuente simulada ISSF/ISTA.",
    { especie: z.enum(["aleta_amarilla", "barrilete", "patudo", "albacora"]) },
    async ({ especie }) => {
      const d = PRECIOS_ATUN[especie];
      const signo = d.variacion >= 0 ? "▲" : "▼";
      return { content: [{ type: "text", text:
`📊 PRECIO SPOT ATÚN — ${especie.replace(/_/g, " ").toUpperCase()}
${"─".repeat(45)}
💵 Precio actual  : ${d.precio.toLocaleString()} ${d.moneda}
📈 Tendencia      : ${d.tendencia.toUpperCase()}
${signo} Variación 30d  : ${Math.abs(d.variacion)}%

Fuente: Simulación educativa FC Advisory | Dic 2024`
      }] };
    }
  );

  // ── TOOL 2: Ratios financieros ───────────────────────────────
  server.tool(
    "get_ratios_financieros",
    "Devuelve los principales KPIs financieros de las 5 empresas pesqueras del caso de estudio.",
    { empresa: z.enum(["OcéanoSur Export","PacificTrace Seafood","AndeanSea Compliance","TunaPack Industries","BlueFin Global Trading"]) },
    async ({ empresa }) => {
      const r = RATIOS[empresa];
      return { content: [{ type: "text", text:
`🏢 RATIOS FINANCIEROS — ${empresa.toUpperCase()}
${"─".repeat(50)}
📅 Período            : Año ${r["Año"]}
📊 ROE                : ${r.ROE}%
📊 ROA                : ${r.ROA}%
💹 Margen Neto        : ${r["Margen Neto"]}%
💧 Liquidez Corriente : ${r["Liquidez Corriente"]}x
⚖️  Deuda/Capital     : ${r["Deuda/Capital"]}x
💰 EBITDA             : USD ${Number(r.EBITDA_USD).toLocaleString()}

Fuente: Datos ficticios — uso pedagógico FC Advisory`
      }] };
    }
  );

  // ── TOOL 3: Alertas RASFF ────────────────────────────────────
  server.tool(
    "alerta_rasff",
    "Consulta alertas sanitarias RASFF del sector atún Ecuador. Datos ficticios para clase.",
    { nivel_riesgo: z.enum(["GRAVE","MODERADO","LEVE","TODAS"]) },
    async ({ nivel_riesgo }) => {
      const alertas = nivel_riesgo === "TODAS"
        ? ALERTAS_RASFF
        : ALERTAS_RASFF.filter(a => a.riesgo === nivel_riesgo);
      if (!alertas.length)
        return { content: [{ type: "text", text: `✅ No hay alertas RASFF activas de nivel ${nivel_riesgo}.` }] };
      const texto = alertas.map(a =>
`🚨 ALERTA ${a.riesgo} — ${a.id}
${"─".repeat(50)}
🏢 Empresa  : ${a.empresa}
📦 Producto : ${a.producto}
⚠️  Motivo  : ${a.motivo}
🌍 Países   : ${a.paises_afectados.join(", ")}
📅 Fecha    : ${a.fecha}
📋 Estado   : ${a.estado}`).join("\n\n");
      return { content: [{ type: "text", text: texto }] };
    }
  );

  // ── TOOL 4: Punto de equilibrio ──────────────────────────────
  server.tool(
    "calcular_punto_equilibrio",
    "Calcula el break-even en unidades y USD para una línea de conservas de atún.",
    {
      costos_fijos_usd:   z.number().positive(),
      precio_venta_usd:   z.number().positive(),
      costo_variable_usd: z.number().positive(),
    },
    async ({ costos_fijos_usd, precio_venta_usd, costo_variable_usd }) => {
      if (precio_venta_usd <= costo_variable_usd)
        return { content: [{ type: "text", text: "❌ ERROR: Precio de venta debe ser mayor al costo variable. Margen negativo — operación no viable." }] };
      const mc = precio_venta_usd - costo_variable_usd;
      const pe_u = Math.ceil(costos_fijos_usd / mc);
      const pe_usd = pe_u * precio_venta_usd;
      return { content: [{ type: "text", text:
`📐 PUNTO DE EQUILIBRIO
${"─".repeat(50)}
💵 Costos fijos          : USD ${costos_fijos_usd.toLocaleString()}
🏷️  Precio venta          : USD ${precio_venta_usd.toFixed(2)}/unidad
🔧 Costo variable        : USD ${costo_variable_usd.toFixed(2)}/unidad
─────────────────────────────────────────────
✅ Margen contribución   : USD ${mc.toFixed(2)} (${((mc/precio_venta_usd)*100).toFixed(1)}%)
📦 Break-even            : ${pe_u.toLocaleString()} unidades/mes
💰 Break-even            : USD ${pe_usd.toLocaleString()}/mes

FC Advisory | Herramienta educativa — Master CFO IA`
      }] };
    }
  );

  // ── TOOL 5: Estado de embarques ──────────────────────────────
  server.tool(
    "get_estado_embarque",
    "Consulta el estado de un embarque. Códigos: OCE-2024-441, PAC-2024-318, TUN-2024-527",
    { codigo_orden: z.string() },
    async ({ codigo_orden }) => {
      const e = EMBARQUES[codigo_orden.toUpperCase()];
      if (!e) return { content: [{ type: "text", text: `❌ Código "${codigo_orden}" no encontrado.\nDisponibles: ${Object.keys(EMBARQUES).join(", ")}` }] };
      return { content: [{ type: "text", text:
`🚢 EMBARQUE — ${codigo_orden.toUpperCase()}
${"─".repeat(50)}
📦 Contenedor : ${e.contenedor}
🛫 Origen     : ${e.origen}
🛬 Destino    : ${e.destino}
📋 Estado     : ${e.estado}
📅 ETA        : ${e.eta}
🐟 Carga      : ${e.carga}
⚖️  Toneladas : ${e.toneladas} TM

FC Advisory | Trazabilidad simulada`
      }] };
    }
  );
}
