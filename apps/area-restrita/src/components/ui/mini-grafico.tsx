"use client";

import * as React from "react";
import { cn } from "./utils";
import { curvaMonotona } from "./graficos-inteligencia";

/**
 * MiniGrafico (o gráfico pequeno de dentro de um card)
 *
 * O minigráfico oficial do DS para cards de indicador (CardIndicador, prop grafico) e cards de resumo: mostra só a
 * forma da série (subiu, caiu, ficou parada), sem eixos, sem grade e sem números. O número que importa já está escrito
 * no card; o minigráfico nunca é a única forma de ler o dado.
 *
 * - tipo="linha" (padrão): tendência no tempo. Linha fina (1,5 px) na curva suave do DS (curvaMonotona) e um ponto no
 *   último valor.
 * - tipo="area": a mesma linha com o preenchimento em degradê, para volume acumulado.
 * - tipo="barras": períodos separados (dias, semanas), para comparar um a um.
 * - tom="destaque" (padrão): a cor 1 dos gráficos (--chart-1). tom="contexto": o cinza de contexto (--chart-neutral),
 *   para a série que só dá contexto ou para uma queda que não é alerta.
 *
 * Sempre só com os tokens de gráfico do DS. Ocupa a largura e a altura do contêiner (no CardIndicador, 48 px de altura);
 * estica sem distorcer o traço. Entrada: a linha se desenha da esquerda para a direita e as barras crescem de baixo,
 * com os tokens de movimento; com "menos movimento", aparece parado. Sem rotulo, é decorativo (aria-hidden); com
 * rotulo, vira uma imagem com esse nome para leitores de tela.
 */
export type MiniGraficoProps = {
  valores: number[];
  tipo?: "linha" | "area" | "barras";
  tom?: "destaque" | "contexto";
  /** Nome para leitores de tela ("Buscas nos últimos 12 meses: subindo"). Sem ele, o gráfico é decorativo. */
  rotulo?: string;
  /** Ponto no último valor (linha e área). Padrão: sim. */
  pontoFinal?: boolean;
  /** Animação de entrada (respeita "menos movimento"). Padrão: sim. */
  animar?: boolean;
  className?: string;
};

const COR = { destaque: "var(--chart-1)", contexto: "var(--chart-neutral)" } as const;

export function MiniGrafico({ valores, tipo = "linha", tom = "destaque", rotulo, pontoFinal = true, animar = true, className }: MiniGraficoProps) {
  const id = "mg" + React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const cor = COR[tom];
  const n = valores.length;
  if (!n) return null;
  const min = tipo === "barras" ? 0 : Math.min(...valores);
  const max = Math.max(...valores);
  const faixa = max - min || 1;
  // margem de 3 unidades em cima e embaixo: o traço e o ponto não encostam na borda
  const y = (v: number) => 37 - ((v - min) / faixa) * 34;
  const x = (i: number) => (n === 1 ? 50 : (i / (n - 1)) * 100);
  const pts: [number, number][] = valores.map((v, i) => [x(i), y(v)]);
  const linha = curvaMonotona(pts);
  const ultimo = pts[n - 1]!;
  return (
    <div
      data-slot="mini-grafico"
      data-tipo={tipo}
      data-animar={animar ? "" : undefined}
      role={rotulo ? "img" : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
      className={cn("ds-mini-grafico relative h-full min-h-8 w-full", className)}
      style={{ "--mg-cor": cor } as React.CSSProperties}
    >
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" focusable="false">
        {tipo === "barras" ? (
          valores.map((v, i) => {
            const largura = 100 / n;
            const altura = Math.max(((v - min) / faixa) * 37, 1.5);
            return (
              <rect
                key={i}
                className="ds-mini-grafico__barra"
                style={{ "--i": i } as React.CSSProperties}
                x={i * largura + largura * 0.18}
                y={40 - altura}
                width={largura * 0.64}
                height={altura}
                fill={i === n - 1 ? cor : `color-mix(in oklab, ${cor} 45%, transparent)`}
              />
            );
          })
        ) : (
          <>
            {tipo === "area" && (
              <>
                <defs>
                  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={cor} stopOpacity={0.22} />
                    <stop offset="100%" stopColor={cor} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <path className="ds-mini-grafico__area" d={`${linha} L 100 40 L 0 40 Z`} fill={`url(#${id})`} />
              </>
            )}
            <path className="ds-mini-grafico__linha" d={linha} fill="none" stroke={cor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </>
        )}
      </svg>
      {tipo !== "barras" && pontoFinal && (
        <span
          aria-hidden
          className="ds-mini-grafico__ponto absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card"
          style={{ left: `${ultimo[0]}%`, top: `${(ultimo[1] / 40) * 100}%`, backgroundColor: cor }}
        />
      )}
    </div>
  );
}
