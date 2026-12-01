"use client";

import * as React from "react";

import { cn } from "./utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

/**
 * AbasOuAcordeao: as abas em pílula de dentro de um card que, no celular, viram sanfona (Accordion do DS) quando são
 * três ou mais.
 *
 * - No celular (abaixo de 640 px, o mesmo corte "sm" que o DS usa para o celular nos botões, nos campos e nas abas):
 *   até 2 itens, abas em pílula; 3 itens ou mais, sanfona, com um item aberto por vez (o escolhido) e os outros
 *   fechados, cada um com o rótulo e o selo à vista.
 * - No tablet e no computador (640 px ou mais): sempre abas em pílula (TabsList padrão).
 * - Só para abas dentro de um card. Direto no fundo da página, use as abas sublinhadas.
 * - O item escolhido é o mesmo nos dois modos: girar o aparelho ou mudar a largura não perde a escolha.
 * - Na renderização no servidor sai em abas; no navegador, a largura decide.
 *
 * Acessibilidade: abas com role="tablist" (setas, Home e End); sanfona com botões que dizem se estão abertos
 * (aria-expanded) e a região ligada ao botão. Alvos de 44 px no toque.
 */

type ItemDasAbas = {
  valor: string;
  rotulo: React.ReactNode;
  /** Selo opcional ao lado do rótulo (por exemplo, a quantidade num Badge), nos dois modos. */
  selo?: React.ReactNode;
  conteudo: React.ReactNode;
};

type AbasOuAcordeaoProps = {
  itens: ItemDasAbas[];
  /** Nome do grupo, para leitores de tela (aria-label das abas e da sanfona). */
  rotulo: string;
  /** Controlado: o item escolhido. */
  valor?: string;
  /** Não controlado: o item escolhido no começo (padrão: o primeiro). */
  valorInicial?: string;
  onValueChange?: (valor: string) => void;
  /** "auto" (padrão) segue a largura da tela; "abas" e "acordeao" fixam um dos dois, só para demonstrações. */
  modo?: "auto" | "abas" | "acordeao";
  className?: string;
};

const CONSULTA_CELULAR = "(max-width: 639.98px)";

function useCelular() {
  return React.useSyncExternalStore(
    (avisar) => {
      if (typeof window === "undefined" || !window.matchMedia) return () => {};
      const mq = window.matchMedia(CONSULTA_CELULAR);
      mq.addEventListener("change", avisar);
      return () => mq.removeEventListener("change", avisar);
    },
    () => (typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(CONSULTA_CELULAR).matches),
    () => false,
  );
}

function AbasOuAcordeao({ itens, rotulo, valor, valorInicial, onValueChange, modo = "auto", className }: AbasOuAcordeaoProps) {
  const celular = useCelular();
  const [interno, setInterno] = React.useState(valorInicial ?? itens[0]?.valor ?? "");
  const atual = valor ?? interno;
  const escolher = (v: string) => {
    if (valor === undefined) setInterno(v);
    onValueChange?.(v);
  };
  // Na sanfona, fechar o item aberto não troca a escolha: só recolhe.
  const [fechado, setFechado] = React.useState(false);

  const acordeao = modo === "acordeao" || (modo === "auto" && celular && itens.length >= 3);
  if (acordeao) {
    return (
      <Accordion
        type="single"
        collapsible
        aria-label={rotulo}
        data-slot="abas-ou-acordeao"
        data-modo="acordeao"
        value={fechado ? "" : atual}
        onValueChange={(v) => {
          if (v) { setFechado(false); escolher(v); } else setFechado(true);
        }}
        className={cn("w-full", className)}
      >
        {itens.map((i) => (
          <AccordionItem key={i.valor} value={i.valor}>
            <AccordionTrigger className="min-h-11">
              <span className="inline-flex min-w-0 items-center gap-2">{i.rotulo}{i.selo}</span>
            </AccordionTrigger>
            <AccordionContent className="text-body">{i.conteudo}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  }

  return (
    <Tabs value={atual} onValueChange={escolher} data-slot="abas-ou-acordeao" data-modo="abas" className={cn("gap-3", className)}>
      <TabsList aria-label={rotulo}>
        {itens.map((i) => (
          <TabsTrigger key={i.valor} value={i.valor}>{i.rotulo}{i.selo}</TabsTrigger>
        ))}
      </TabsList>
      {itens.map((i) => (
        <TabsContent key={i.valor} value={i.valor}>{i.conteudo}</TabsContent>
      ))}
    </Tabs>
  );
}

export { AbasOuAcordeao };
export type { AbasOuAcordeaoProps, ItemDasAbas };
