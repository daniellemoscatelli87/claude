"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "./utils";

/**
 * Dois estilos de abas, escolhidos pelo lugar onde ficam (regra do DS):
 * - "pilula" (padrão): trilho cinza com a aba escolhida em branco. Só dentro de um card.
 * - "sublinhado": rótulos soltos sobre uma linha divisória sutil, com a aba escolhida marcada por um indicador na cor
 *   da marca. Para abas direto no fundo da página, fora de cards. As abas do cabeçalho da página (AbasDaPagina, em
 *   painel-cabecalho.tsx) usam este mesmo desenho, com as mesmas classes (abasSublinhadas).
 * O estilo vai na TabsList (estilo="sublinhado") e as TabsTrigger dentro dela seguem sozinhas.
 * O Controle segmentado (SegmentedControl) não é aba: é um campo que escolhe um valor.
 */
type EstiloDasAbas = "pilula" | "sublinhado";
const EstiloDasAbasContext = React.createContext<EstiloDasAbas>("pilula");

// No servidor (renderização no servidor) não existe layout: useEffect lá, useLayoutEffect no navegador.
const useLayoutSeguro = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

/**
 * O desenho único das abas sublinhadas (TabsList estilo="sublinhado" e AbasDaPagina):
 * - aba: 44 px de altura, 16 px dos lados, texto de 14 px (16 px a partir de 640 px), em cinza que escurece no hover;
 *   a escolhida em --primary-text e seminegrito (a largura do negrito fica reservada, para nada pular); foco pelo
 *   teclado com o anel do DS por dentro da aba;
 * - divisoria: linha sutil (--border) na largura toda, embaixo das abas;
 * - indicador: barra de 2 px na cor da marca, por cima da linha, que desliza até a aba escolhida (duração normal,
 *   curva snappy); com "menos movimento", muda sem deslizar.
 */
const abasSublinhadas = {
  aba: "relative inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-t-sm px-4 pb-3 pt-2 text-body-sm font-medium sm:text-body transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ativa: "text-primary-text",
  inativa: "text-muted-foreground hover:text-foreground",
  divisoria: "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-border",
  indicador: "pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-primary",
  deslize: "transition-[transform,width] duration-[var(--duration-normal)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
} as const;

/* TabsList sublinhada: sem rolagem para o lado; quando as abas não cabem, quebram de linha (a divisória fica embaixo da
   última linha e o indicador embaixo da aba escolhida). */
const listaSublinhada = "relative flex w-full max-w-full flex-wrap items-end";
const abaSublinhada = cn(
  abasSublinhadas.aba,
  "group data-[state=active]:text-primary-text data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground",
);

/** Indicador que desliza até a aba escolhida da TabsList sublinhada (mede a aba com data-state="active" da lista em volta). */
function IndicadorDaAba() {
  const eu = React.useRef<HTMLSpanElement>(null);
  const [pos, setPos] = React.useState<{ x: number; y: number; w: number } | null>(null);
  const [pronto, setPronto] = React.useState(false);
  useLayoutSeguro(() => {
    const l = eu.current?.parentElement;
    if (!l) return;
    const medir = () => {
      const a = l.querySelector<HTMLElement>("[role=tab][data-state=active]");
      setPos(a ? { x: a.offsetLeft, y: a.offsetTop + a.offsetHeight - l.clientHeight, w: a.offsetWidth } : null);
    };
    medir();
    const mo = typeof MutationObserver === "undefined" ? null : new MutationObserver(medir);
    mo?.observe(l, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-state"] });
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(medir);
    if (ro) { ro.observe(l); l.querySelectorAll("[role=tab]").forEach(t => ro.observe(t)); }
    return () => { mo?.disconnect(); ro?.disconnect(); };
  }, []);
  // Só desliza depois da primeira medida (na entrada, aparece já no lugar).
  React.useEffect(() => { const id = requestAnimationFrame(() => setPronto(true)); return () => cancelAnimationFrame(id); }, []);
  return (
    <span
      ref={eu}
      aria-hidden
      data-slot="tabs-indicador"
      className={cn(abasSublinhadas.indicador, pronto && abasSublinhadas.deslize, !pos && "opacity-0")}
      style={pos ? { width: pos.w, transform: `translate(${pos.x}px, ${pos.y}px)` } : { width: 0 }}
    />
  );
}

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

/**
 * Lista de abas (pílula): nunca rola para o lado. Quando as abas não cabem numa linha, quebram para a linha de baixo. No celular
 * (abaixo de 640 px) viram uma grade de colunas iguais (quantas couberem com 8rem cada, em geral duas), na largura toda,
 * e cada aba tem 44 px de altura (regra do DS).
 */
function TabsList({
  className,
  estilo = "pilula",
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & {
  /** "pilula" (padrão, dentro de cards) ou "sublinhado" (direto no fundo da página). */
  estilo?: EstiloDasAbas;
}) {
  return (
    <EstiloDasAbasContext.Provider value={estilo}>
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-estilo={estilo}
      className={cn(
        estilo === "sublinhado" ? listaSublinhada : "bg-muted text-muted-foreground inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-md p-1 max-sm:grid max-sm:w-full max-sm:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))]",
        className,
      )}
      {...props}
    >
      {children}
      {estilo === "sublinhado" && <span aria-hidden data-slot="tabs-divisoria" className={abasSublinhadas.divisoria} />}
      {estilo === "sublinhado" && <IndicadorDaAba />}
    </TabsPrimitive.List>
    </EstiloDasAbasContext.Provider>
  );
}

function TabsTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const estilo = React.useContext(EstiloDasAbasContext);
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        estilo === "sublinhado" ? abaSublinhada : "data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-[var(--shadow-sm)] data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input-fundo/30 dark:text-muted-foreground inline-flex items-center justify-center gap-1 rounded-sm border border-transparent px-4 py-2 text-body-sm font-medium whitespace-nowrap toque:min-h-11 max-sm:whitespace-normal max-sm:px-3 max-sm:text-center transition-[color,box-shadow] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {estilo === "sublinhado" ? (
        // A largura do seminegrito fica reservada (cópia invisível), para a aba não mudar de tamanho quando é escolhida.
        <span className="grid">
          <span className="col-start-1 row-start-1 inline-flex items-center justify-center gap-2 group-data-[state=active]:font-semibold">{children}</span>
          <span aria-hidden className="invisible col-start-1 row-start-1 inline-flex h-0 items-center justify-center gap-2 font-semibold">{children}</span>
        </span>
      ) : children}
    </TabsPrimitive.Trigger>
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
export type { EstiloDasAbas };
export { abasSublinhadas };
