// Junta os cases reais e, só enquanto permitido, os de exemplo (simulação de layout).
// Os exemplos somem quando: a página /cases/ está "publicada" em src/rotas.json, OU o build roda com
// VITE_CASES_OCULTAR_EXEMPLOS=1. Assim os nomes fictícios nunca vão ao ar como se fossem clientes.
import { REACT } from "@/rotas";
import { CASES_DE_EXEMPLO } from "./cases-exemplo";
import { CASES_REAIS } from "./cases";
import type { Case, TagDeCase } from "./tipos";

export const MOSTRAR_EXEMPLOS = REACT.cases !== "publicada" && import.meta.env.VITE_CASES_OCULTAR_EXEMPLOS !== "1";

export const CASES: Case[] = [...CASES_REAIS, ...(MOSTRAR_EXEMPLOS ? CASES_DE_EXEMPLO : [])];

/** Filtros da página, na ordem pedida. null = Todos. */
export const FILTROS: TagDeCase[] = ["Design Leadership", "Product Discovery", "Service Design", "Inovação", "Estratégia"];

/** Divide a lista filtrada entre o destaque (o primeiro marcado como destaque que passa no filtro) e a grade. */
export function separarCases(cases: Case[], filtro: TagDeCase | null) {
  const visiveis = filtro ? cases.filter((c) => c.tags.includes(filtro)) : cases;
  const destaque = visiveis.find((c) => c.destaque) ?? null;
  return { destaque, outros: visiveis.filter((c) => c !== destaque), total: visiveis.length };
}

export type { Case, TagDeCase } from "./tipos";
