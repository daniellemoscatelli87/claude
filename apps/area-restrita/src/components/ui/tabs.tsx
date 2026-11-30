"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "./utils";

/**
 * Dois estilos de abas, escolhidos pelo lugar onde ficam (regra do DS):
 * - "pilula" (padrão): trilho cinza com a aba escolhida em branco. Só dentro de um card.
 * - "sublinhado": rótulos soltos, só a aba escolhida sublinhada na cor da marca. Para abas direto no
 *   fundo da página, fora de cards (por exemplo, logo abaixo do título da página).
 * O estilo vai na TabsList (estilo="sublinhado") e as TabsTrigger dentro dela seguem sozinhas.
 * O Controle segmentado (SegmentedControl) não é aba: é um campo que escolhe um valor.
 */
type EstiloDasAbas = "pilula" | "sublinhado";
const EstiloDasAbasContext = React.createContext<EstiloDasAbas>("pilula");

/* Sublinhado: sem linha de base de ponta a ponta (o espaçamento separa); só a
   aba escolhida tem o sublinhado de 2 px na cor da marca, com o texto em --primary-text e seminegrito. O primeiro rótulo
   se alinha ao título da página (-ml-3). Sem rolagem para o lado: quando não cabem, as abas quebram de linha. 44 px de
   altura no toque. Foco só pelo teclado, com o anel do DS colado ao rótulo. */
const listaSublinhada = "-ml-3 flex max-w-[calc(100%+0.75rem)] flex-wrap items-end gap-x-1";
const abaSublinhada =
  "inline-flex items-center justify-center gap-1 min-h-10 toque:min-h-11 border-b-2 px-3 py-2 text-body whitespace-nowrap transition-[color,border-color] duration-[var(--duration-fast)] data-[state=active]:border-primary data-[state=active]:font-semibold data-[state=active]:text-[var(--primary-text,var(--primary))] data-[state=inactive]:border-transparent data-[state=inactive]:font-medium data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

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
    />
    </EstiloDasAbasContext.Provider>
  );
}

function TabsTrigger({
  className,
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
    />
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
