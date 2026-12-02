"use client";

import * as React from "react";
import { cn } from "./utils";

/**
 * EsqueletoDoCard (o card enquanto o conteúdo carrega)
 *
 * O lugar de cada parte do card, desenhado antes do conteúdo chegar: a pessoa já vê a forma do que vai aparecer e a
 * tela não pula quando os dados chegam. Cada modelo repete a anatomia de um tipo de card do DS:
 *
 * - "padrao": título, duas linhas de texto, divisor e a ação à direita (Card com CardFooter).
 * - "midia": foto em cima (16:10), título, texto e a ação (Card com CardMidia, CardDePublicacao vertical).
 * - "horizontal": foto à esquerda, na altura inteira, e o texto à direita (Card horizontal, CardDePublicacao horizontal).
 * - "indicador": rótulo, ícone com base, número grande e o minigráfico (CardIndicador).
 * - "peca": foto quadrada, nome em duas linhas, preço, estoque e a ação (card de peça ou de produto).
 * - "lista": linhas com ícone, título e uma linha de apoio (listas dentro de um card).
 *
 * Desenho: blocos num cinza feito do texto a 8% sobre o card (visível no claro e no escuro), linhas de texto em pílula, foto e ícone com os cantos do DS, a mesma
 * borda e o mesmo respiro do card de verdade. Um brilho suave atravessa os blocos da esquerda para a direita, devagar;
 * com "menos movimento", os blocos ficam parados. O card anuncia "Carregando" uma vez (role="status") e fica com
 * aria-busy; os blocos são escondidos dos leitores de tela.
 */
export type ModeloDoEsqueleto = "padrao" | "midia" | "horizontal" | "indicador" | "peca" | "lista";

export type EsqueletoDoCardProps = {
  modelo?: ModeloDoEsqueleto;
  /** Linhas de texto (padrao, midia e horizontal) ou itens (lista). */
  linhas?: number;
  /** Mostra o lugar da ação (padrão: sim, menos no indicador). */
  comAcao?: boolean;
  /** Texto lido pelos leitores de tela. */
  rotulo?: string;
  className?: string;
};

function Bloco({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <span aria-hidden className={cn("ds-esqueleto__bloco", className)} style={style} />;
}

/** Linhas de texto com larguras que variam (a última mais curta), como um parágrafo de verdade. */
function Linhas({ n, altura = "h-3" }: { n: number; altura?: string }) {
  const larguras = ["100%", "92%", "84%", "96%", "88%"];
  return (
    <div className="grid gap-2">
      {Array.from({ length: n }, (_, i) => (
        <Bloco key={i} className={cn(altura, "rounded-full")} style={{ width: i === n - 1 && n > 1 ? "62%" : larguras[i % larguras.length] }} />
      ))}
    </div>
  );
}

function Acao({ largura = "w-28" }: { largura?: string }) {
  return (
    <div className="ds-esqueleto__acoes">
      <Bloco className={cn("h-9 rounded-full", largura)} />
    </div>
  );
}

export function EsqueletoDoCard({ modelo = "padrao", linhas, comAcao, rotulo = "Carregando", className }: EsqueletoDoCardProps) {
  const acao = comAcao ?? modelo !== "indicador";
  return (
    <div
      role="status"
      aria-busy="true"
      data-slot="esqueleto-do-card"
      data-modelo={modelo}
      className={cn(
        "ds-esqueleto @container/esqueleto min-w-0 overflow-hidden rounded-xl border border-border bg-card",
        className,
      )}
    >
      <span className="sr-only">{rotulo}</span>
      <div className={cn("flex h-full min-w-0", modelo === "horizontal" ? "flex-col @md/esqueleto:flex-row" : "flex-col")}>

      {modelo === "midia" && <Bloco className="aspect-[16/10] w-full rounded-none" />}
      {modelo === "peca" && <Bloco className="aspect-square w-full rounded-none" />}
      {modelo === "horizontal" && <Bloco className="aspect-[16/10] w-full shrink-0 rounded-none @md/esqueleto:aspect-auto @md/esqueleto:min-h-40 @md/esqueleto:w-2/5" />}

      <div className={cn("flex min-w-0 flex-1 flex-col", modelo === "indicador" ? "gap-4 p-5" : "gap-4 p-6")}>
        {modelo === "indicador" ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <Bloco className="mt-1 h-3 w-2/5 rounded-full" />
              <Bloco className="size-9 shrink-0 rounded-md" />
            </div>
            <Bloco className="h-8 w-1/2 rounded-md" />
            <Bloco className="h-12 w-full rounded-md" />
            <Bloco className="h-3 w-1/3 rounded-full" />
          </>
        ) : modelo === "lista" ? (
          <>
            <Bloco className="h-4 w-2/5 rounded-full" />
            <ul className="grid gap-4">
              {Array.from({ length: linhas ?? 3 }, (_, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Bloco className="size-9 shrink-0 rounded-md" />
                  <div className="grid flex-1 gap-2">
                    <Bloco className="h-3 rounded-full" style={{ width: `${70 - i * 8}%` }} />
                    <Bloco className="h-2.5 w-2/5 rounded-full" />
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : modelo === "peca" ? (
          <>
            <div className="grid gap-2">
              <Bloco className="h-4 w-11/12 rounded-full" />
              <Bloco className="h-4 w-3/5 rounded-full" />
            </div>
            <Bloco className="h-3 w-2/5 rounded-full" />
            <Bloco className="h-6 w-1/3 rounded-md" />
            <Bloco className="h-3 w-1/2 rounded-full" />
          </>
        ) : (
          <>
            <Bloco className="h-4 w-3/5 rounded-full" />
            <Linhas n={linhas ?? 2} />
          </>
        )}
        {acao && <Acao largura={modelo === "peca" ? "w-24" : "w-28"} />}
      </div>
      </div>
    </div>
  );
}
