"use client";

import * as React from "react";
import { Clock, Tag } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { AcoesDoCard } from "./acoes-do-card";
import { EtiquetaComMarcador } from "./etiqueta";

/**
 * CardDePromocao (a apresentação comercial de um ou mais produtos)
 *
 * Categoria própria, separada do card de publicação: a publicação conta uma novidade e leva a um texto; a promoção
 * mostra o que está à venda, o preço e o prazo, e leva à compra ou à lista de produtos. A anatomia, de cima para baixo:
 *
 * 1. Selo da promoção (etiqueta com ícone de etiqueta de preço) e o prazo, com ícone de relógio (nunca só a cor).
 * 2. Título da promoção (até 2 linhas, depois reticências) e uma frase de apoio opcional (até 2 linhas).
 * 3. Os produtos:
 *    - um produto: a foto grande em cima, com o desconto no canto; nome (até 2 linhas) e o preço embaixo do título;
 *    - de 2 a 4 produtos: uma grade de miniaturas (foto quadrada, nome em até 2 linhas, preço e desconto). Mais de 4: os 4
 *      primeiros e a contagem do resto ("e mais 3 produtos").
 * 4. O preço: o atual em negrito; o antigo riscado antes dele (lido "De … por …" pelos leitores de tela) e o desconto
 *    calculado ("-30%") quando há preço antigo.
 * 5. A linha da ação (AcoesDoCard): divisor suave e a ação à direita; a secundária, opcional, é um botão link.
 *
 * Sem foto, cada produto mostra o ícone passado (ou o ícone de etiqueta) na base cinza. Os textos, os preços e o prazo
 * vêm do produto que usa o DS; o DS não define regras de desconto nem de prazo.
 */
export type ProdutoDaPromocao = {
  nome: string;
  preco: number;
  precoAntigo?: number;
  imagem?: { src: string; alt: string };
  /** Ícone quando não há foto. */
  icone?: React.ReactNode;
};

type AcaoDaPromocao = { rotulo: string; href?: string; onClick?: () => void };

export type CardDePromocaoProps = {
  titulo: string;
  produtos: ProdutoDaPromocao[];
  acao: AcaoDaPromocao;
  secundaria?: AcaoDaPromocao;
  /** Texto do selo (padrão "Promoção"). */
  selo?: string;
  /** Prazo ("Até 15/12"). */
  prazo?: string;
  descricao?: string;
  /** Formato do preço (padrão: real brasileiro). */
  formatarPreco?: (n: number) => string;
  nivel?: 2 | 3 | 4;
  className?: string;
};

const fmt = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const precoPadrao = (n: number) => fmt.format(n);

function desconto(p: ProdutoDaPromocao) {
  if (p.precoAntigo === undefined || p.precoAntigo <= p.preco) return null;
  return Math.round((1 - p.preco / p.precoAntigo) * 100);
}

function Preco({ p, formatar, grande }: { p: ProdutoDaPromocao; formatar: (n: number) => string; grande?: boolean }) {
  const d = desconto(p);
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      {p.precoAntigo !== undefined && (
        <span className="text-label font-medium text-muted-foreground line-through"><span className="sr-only">De </span>{formatar(p.precoAntigo)}</span>
      )}
      <span className={cn("font-bold tracking-[-0.02em] tabular-nums text-foreground", grande ? "text-h3" : "text-body")}>
        {p.precoAntigo !== undefined && <span className="sr-only">por </span>}{formatar(p.preco)}
      </span>
      {d !== null && !grande && <span className="rounded-full bg-[var(--primary-muted)] px-2 py-0.5 text-caption font-bold text-[var(--primary-text,var(--primary))]">-{d}%<span className="sr-only"> de desconto</span></span>}
    </p>
  );
}

function Midia({ p, className }: { p: ProdutoDaPromocao; className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden bg-muted", className)}>
      {p.imagem ? (
        <img src={p.imagem.src} alt={p.imagem.alt} loading="lazy" className="h-full w-full object-cover transition-[scale] duration-[var(--duration-xslow)] ease-[var(--ease-out)] group-hover/promocao:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/promocao:scale-100" />
      ) : (
        <span aria-hidden className="text-[var(--primary-text,var(--primary))] [&>svg]:size-8">{p.icone ?? <Tag />}</span>
      )}
    </div>
  );
}

function BotaoDaAcao({ a, variante }: { a: AcaoDaPromocao; variante?: "link" }) {
  return a.href ? (
    <Button asChild size="sm" variant={variante}><a href={a.href} onClick={a.onClick}>{a.rotulo}</a></Button>
  ) : (
    <Button type="button" size="sm" variant={variante} onClick={a.onClick}>{a.rotulo}</Button>
  );
}

export function CardDePromocao({ titulo, produtos, acao, secundaria, selo = "Promoção", prazo, descricao, formatarPreco = precoPadrao, nivel = 3, className }: CardDePromocaoProps) {
  const id = React.useId();
  const Titulo = `h${nivel}` as "h2" | "h3" | "h4";
  const unico = produtos.length === 1;
  const visiveis = produtos.slice(0, 4);
  const resto = produtos.length - visiveis.length;
  const primeiro = produtos[0];
  const dUnico = unico && primeiro ? desconto(primeiro) : null;
  return (
    <article
      data-slot="card-de-promocao"
      data-produtos={unico ? "um" : "varios"}
      aria-labelledby={`${id}-titulo`}
      className={cn(
        "group/promocao @container/promocao flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground",
        "transition-[border-color,box-shadow] duration-[var(--duration-normal)] ease-[var(--ease-out)] hover:border-[var(--border-strong)] motion-reduce:transition-none",
        className,
      )}
    >
      {unico && primeiro && (
        <div className="relative">
          <Midia p={primeiro} className="aspect-[4/3] w-full" />
          {dUnico !== null && (
            <span className="absolute left-4 top-4 rounded-full border border-border bg-card px-2.5 py-1 text-label font-bold text-primary-text shadow-[var(--shadow-sm)]">-{dUnico}%<span className="sr-only"> de desconto</span></span>
          )}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <EtiquetaComMarcador tamanho="pequena" marcador={<Tag aria-hidden />}>{selo}</EtiquetaComMarcador>
          {prazo && (
            <span className="inline-flex items-center gap-1 text-label font-medium text-muted-foreground">
              <Clock aria-hidden className="size-3.5 shrink-0" />{prazo}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <Titulo id={`${id}-titulo`} title={titulo} className="line-clamp-2 text-subtitle font-bold leading-snug tracking-[-0.01em] text-foreground [overflow-wrap:anywhere]">{titulo}</Titulo>
          {descricao && <p className="mt-1 line-clamp-2 text-body-sm leading-relaxed text-muted-foreground">{descricao}</p>}
        </div>
        {unico && primeiro ? (
          <div className="min-w-0">
            <p title={primeiro.nome} className="line-clamp-2 text-body-sm font-semibold text-foreground">{primeiro.nome}</p>
            <div className="mt-1"><Preco p={primeiro} formatar={formatarPreco} grande /></div>
          </div>
        ) : (
          <div className="min-w-0">
            <ul className="grid grid-cols-1 gap-3 @[22rem]/promocao:grid-cols-2">
              {visiveis.map(p => {
                return (
                  <li key={p.nome} className="flex min-w-0 items-center gap-3 rounded-lg border border-border p-2 @[22rem]/promocao:flex-col @[22rem]/promocao:items-stretch">
                    <div className="relative shrink-0">
                      <Midia p={p} className="size-16 rounded-md @[22rem]/promocao:aspect-square @[22rem]/promocao:size-auto @[22rem]/promocao:w-full" />
                    </div>
                    <div className="min-w-0 @[22rem]/promocao:px-1 @[22rem]/promocao:pb-1">
                      <p title={p.nome} className="line-clamp-2 text-body-sm font-semibold leading-snug text-foreground">{p.nome}</p>
                      <div className="mt-1"><Preco p={p} formatar={formatarPreco} /></div>
                    </div>
                  </li>
                );
              })}
            </ul>
            {resto > 0 && <p className="mt-3 text-body-sm text-muted-foreground">e mais {resto} {resto === 1 ? "produto" : "produtos"}</p>}
          </div>
        )}
        <AcoesDoCard className="mt-auto">
          {secundaria && <BotaoDaAcao a={secundaria} variante="link" />}
          <BotaoDaAcao a={acao} />
        </AcoesDoCard>
      </div>
    </article>
  );
}
