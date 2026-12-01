"use client";

import * as React from "react";
import { ChevronDown, EllipsisVertical } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { Dica } from "./tooltip";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./dropdown-menu";

/**
 * BotaoDeAcoes (menu "Ações")
 *
 * Quando o card tem mais ações, elas ficam num botão de ações padronizado: um botão escrito "Ações", com uma seta
 * para baixo, que abre o menu de opções ao toque. No celular, a palavra "Ações" some e o botão vira um botão com
 * 3 pontinhos verticais.
 *
 * Veio do menu "Ações" da área restrita (Pesquisas › Dados: botão de contorno com os 3 pontinhos, menu alinhado à
 * direita, com ícone em cada opção e as de excluir em vermelho, depois de um separador).
 *
 * - Tablet e computador: botão secundário (contorno, pílula) "Ações" com a seta para baixo (ChevronDown), que gira
 *   quando o menu abre.
 * - Celular (abaixo de 640 px) ou soIcone: botão redondo só de ícone, com os 3 pontinhos verticais (EllipsisVertical),
 *   44 px de área de toque. O nome "Ações" continua para leitores de tela.
 * - soIcone: o nome é "Mais ações" (o padrão dos 3 pontinhos) e aparece na Dica do DS (mouse e foco do teclado). Numa
 *   linha de lista, passe `contexto` com o que a linha mostra (o nome da loja): o leitor de tela ouve
 *   "Mais ações: Loja Aurora", e a dica continua só "Mais ações".
 * - Abre o DropdownMenu do DS, alinhado à borda direita do botão. Teclado: Enter, Espaço ou seta para baixo abrem; as
 *   setas percorrem; Esc fecha e devolve o foco ao botão.
 * - opcoes: rótulo, ícone (Lucide), onSelect ou href (novaAba), destrutiva (cor de erro, depois de um separador) e
 *   desabilitada. Para um menu diferente, passe DropdownMenuItem como children no lugar de opcoes.
 * - No card (regra da ação nos cards): com mais de 2 ações, a principal (pílula) e este botão com as outras; sem uma
 *   principal clara, só este botão. Fica no lado direito da linha da ação (AcoesDoCard / CardFooter).
 */
export type OpcaoDeAcao = {
  rotulo: string;
  icone?: React.ReactNode;
  onSelect?: () => void;
  href?: string;
  novaAba?: boolean;
  /** Ação de excluir ou apagar: cor de erro, depois de um separador. */
  destrutiva?: boolean;
  desabilitada?: boolean;
};

export type BotaoDeAcoesProps = {
  opcoes?: OpcaoDeAcao[];
  /** Nome do botão (visível no tablet e no computador; só para leitores de tela no celular). Padrão: "Ações"; com soIcone,
   *  "Mais ações" (o texto da dica). */
  rotulo?: string;
  /** A que o menu se refere (o nome da loja, da linha). Entra só no nome lido pelo leitor de tela, depois do rótulo
   *  ("Mais ações: Loja Aurora"); a dica e o texto visível mostram só o rótulo. */
  contexto?: string;
  /** Só o ícone dos 3 pontinhos em qualquer largura (por exemplo, numa linha de lista). */
  soIcone?: boolean;
  desabilitado?: boolean;
  /** Alinhamento do menu em relação ao botão. Padrão: "end" (borda direita). */
  alinhar?: "start" | "center" | "end";
  /** Itens do menu feitos à mão (DropdownMenuItem do DS), no lugar de opcoes. */
  children?: React.ReactNode;
  textos?: { novaAba?: string };
  className?: string;
};

function BotaoDeAcoes({ opcoes = [], rotulo: rotuloDado, contexto, soIcone = false, desabilitado, alinhar = "end", children, textos, className }: BotaoDeAcoesProps) {
  const tx = { novaAba: " (abre em nova aba)", ...textos };
  const rotulo = rotuloDado ?? (soIcone ? "Mais ações" : "Ações");
  // O nome lido começa pelo texto visível (ou da dica) e acrescenta o contexto (WCAG 2.5.3).
  const nome = contexto ? `${rotulo}: ${contexto}` : rotulo;
  const primeiraDestrutiva = opcoes.findIndex((o) => o.destrutiva);
  const gatilho = (
    <DropdownMenuTrigger asChild disabled={desabilitado}>
      <Button
        type="button"
        variant="outline"
        aria-label={nome}
        className={cn(
          "group/acoes",
          soIcone ? "size-10 px-0 toque:size-11 max-sm:size-11 pointer-coarse:size-11" : "max-sm:size-11 max-sm:px-0",
        )}
      >
        {!soIcone && <span aria-hidden className="max-sm:hidden">{rotulo}</span>}
        {!soIcone && (
          <ChevronDown aria-hidden className="max-sm:hidden transition-transform duration-[var(--duration-fast)] group-data-[state=open]/acoes:rotate-180 motion-reduce:transition-none" />
        )}
        <EllipsisVertical aria-hidden className={soIcone ? "" : "sm:hidden"} />
      </Button>
    </DropdownMenuTrigger>
  );
  return (
    <span data-slot="botao-de-acoes" className={cn("inline-flex shrink-0", className)}>
      <DropdownMenu>
        {/* Só com ícone: o nome ("Mais ações") aparece na Dica do DS (mouse e foco do teclado), nunca no balão do
            navegador (title); o contexto fica só para o leitor de tela. No toque, o toque abre o menu, sem dica. */}
        {soIcone ? <Dica texto={rotulo} abrirNoToque={false}>{gatilho}</Dica> : gatilho}
        <DropdownMenuContent align={alinhar} className="min-w-56">
          {children ??
            opcoes.map((o, i) => {
              const conteudo = (
                <>
                  {o.icone}
                  {o.rotulo}
                  {o.href && o.novaAba && <span className="sr-only">{tx.novaAba}</span>}
                </>
              );
              return (
                <React.Fragment key={o.rotulo + i}>
                  {i > 0 && i === primeiraDestrutiva && <DropdownMenuSeparator />}
                  <DropdownMenuItem
                    variant={o.destrutiva ? "destructive" : "default"}
                    disabled={o.desabilitada}
                    onSelect={o.onSelect}
                    asChild={!!o.href}
                    className="toque:min-h-11"
                  >
                    {o.href ? (
                      <a href={o.href} {...(o.novaAba ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{conteudo}</a>
                    ) : (
                      conteudo
                    )}
                  </DropdownMenuItem>
                </React.Fragment>
              );
            })}
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}

export { BotaoDeAcoes };
