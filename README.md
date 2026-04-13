# 🐟 MCP CFO IA Demo — FC Advisory
**Master CFO IA | Sector Atún Ecuador**

---

## Estructura del proyecto

```
mcp-cfo-demo/
├── src/
│   ├── index.ts   ← Versión LOCAL stdio (profesor)
│   ├── tools.ts   ← Lógica compartida de herramientas
│   └── data.ts    ← Datos ficticios del caso
├── api/
│   └── mcp.ts     ← Versión VERCEL HTTP (alumnos)
├── vercel.json
├── package.json
└── tsconfig.json
```

---

## Para el profesor (uso local)

```bash
npm install
npm run dev        # Claude Desktop local
npm run inspect    # Inspector en browser
```

Configuración `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "cfo-ia-demo": {
      "command": "/RUTA/mcp-cfo-demo/node_modules/.bin/tsx",
      "args": ["/RUTA/mcp-cfo-demo/src/index.ts"]
    }
  }
}
```

---

## Deploy en Vercel (para alumnos)

### 1. Subir a GitHub
Crea un repositorio en GitHub y sube esta carpeta.

### 2. Deploy en vercel.com
- Entra a vercel.com → "Add New Project"
- Importa tu repositorio de GitHub
- Sin cambiar ninguna configuración → **Deploy**

### 3. URL resultante
```
https://mcp-cfo-demo.vercel.app/mcp
```

---

## Configuración para alumnos

Cada alumno pega esto en su `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "cfo-ia-demo": {
      "type": "http",
      "url": "https://TU-PROYECTO.vercel.app/mcp"
    }
  }
}
```

Reiniciar Claude Desktop. Listo.

---

## Prompts de demostración

```
¿Cuál es el precio actual del atún aleta amarilla?
```
```
Analiza los ratios financieros de TunaPack Industries.
```
```
¿Hay alertas RASFF graves activas en el sector?
```
```
Costos fijos $45,000 · precio venta $3.20 · costo variable $1.80 — ¿cuál es el punto de equilibrio?
```
```
¿En qué estado está el embarque OCE-2024-441?
```
```
Soy el CFO de PacificTrace Seafood. Tenemos alerta RASFF activa y un embarque en aduana. ¿Nuestra liquidez aguanta? Dame un diagnóstico completo.
```

---

*FC Advisory © 2025 | Master CFO IA — Datos ficticios para uso pedagógico*
