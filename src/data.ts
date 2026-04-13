/**
 * data.ts — Base de datos ficticia compartida
 * FC Advisory | Master CFO IA | Sector Atún Ecuador
 */

export const PRECIOS_ATUN: Record<string, { precio: number; moneda: string; tendencia: string; variacion: number }> = {
  aleta_amarilla: { precio: 2340, moneda: "USD/TM", tendencia: "alza",    variacion: +3.2 },
  barrilete:      { precio: 1850, moneda: "USD/TM", tendencia: "baja",    variacion: -1.8 },
  patudo:         { precio: 2680, moneda: "USD/TM", tendencia: "estable", variacion: +0.4 },
  albacora:       { precio: 3100, moneda: "USD/TM", tendencia: "alza",    variacion: +5.1 },
};

export const RATIOS: Record<string, Record<string, number | string>> = {
  "OcéanoSur Export":       { ROE: 18.4, ROA: 9.2,  "Margen Neto": 12.3, "Liquidez Corriente": 1.85, "Deuda/Capital": 0.62, EBITDA_USD: 4200000, Año: 2024 },
  "PacificTrace Seafood":   { ROE: 14.1, ROA: 7.8,  "Margen Neto": 9.6,  "Liquidez Corriente": 2.10, "Deuda/Capital": 0.45, EBITDA_USD: 3100000, Año: 2024 },
  "AndeanSea Compliance":   { ROE: 11.2, ROA: 5.9,  "Margen Neto": 7.1,  "Liquidez Corriente": 1.55, "Deuda/Capital": 0.78, EBITDA_USD: 1800000, Año: 2024 },
  "TunaPack Industries":    { ROE: 22.7, ROA: 11.4, "Margen Neto": 15.8, "Liquidez Corriente": 2.40, "Deuda/Capital": 0.38, EBITDA_USD: 6500000, Año: 2024 },
  "BlueFin Global Trading": { ROE: 9.3,  ROA: 4.7,  "Margen Neto": 6.2,  "Liquidez Corriente": 1.35, "Deuda/Capital": 0.91, EBITDA_USD: 1200000, Año: 2024 },
};

export const ALERTAS_RASFF = [
  { id: "RASFF-2024-0341", empresa: "PacificTrace Seafood",   producto: "Atún aleta amarilla en conserva 185g",    riesgo: "GRAVE",    motivo: "Histamina 420 mg/kg — Límite EU: 200 mg/kg",                             paises_afectados: ["España", "Alemania", "Países Bajos"], fecha: "2024-09-12", estado: "Retirada del mercado"    },
  { id: "RASFF-2024-0198", empresa: "OcéanoSur Export",       producto: "Lomos de atún en aceite de oliva 250g",   riesgo: "MODERADO", motivo: "Etiquetado incorrecto — Alérgeno (soja) no declarado",                   paises_afectados: ["Francia", "Bélgica"],                  fecha: "2024-07-03", estado: "Corrección voluntaria"   },
  { id: "RASFF-2024-0087", empresa: "TunaPack Industries",    producto: "Atún patudo congelado IQF 10kg",          riesgo: "LEVE",     motivo: "Temperatura de transporte fuera de rango (-15°C en lugar de -18°C)",   paises_afectados: ["Italia"],                              fecha: "2024-04-18", estado: "Investigación cerrada"   },
];

export const EMBARQUES: Record<string, { contenedor: string; origen: string; destino: string; estado: string; eta: string; carga: string; toneladas: number }> = {
  "OCE-2024-441": { contenedor: "MSCU7341209", origen: "Manta, Ecuador",      destino: "Valencia, España",          estado: "En tránsito — Canal de Panamá",      eta: "2024-12-18", carga: "Aleta amarilla enlatado",  toneladas: 22 },
  "PAC-2024-318": { contenedor: "CMAU5882034", origen: "Guayaquil, Ecuador",  destino: "Rotterdam, Países Bajos",   estado: "En puerto destino — Aduana",         eta: "2024-12-10", carga: "Barrilete en conserva",    toneladas: 18 },
  "TUN-2024-527": { contenedor: "HLXU3940571", origen: "Manta, Ecuador",      destino: "Hamburgo, Alemania",        estado: "Carga completada — Pendiente zarpe", eta: "2025-01-05", carga: "Lomos de atún IQF",        toneladas: 30 },
};
