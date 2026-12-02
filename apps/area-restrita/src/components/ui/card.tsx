"use client";

import * as React from "react";

import { cn } from "./utils";
import { SemOrientacaoHerdada, useOrientacaoDoCard, type OrientacaoDoCard } from "./grade-de-cards";
import { DivisorDoCard } from "./divisor-do-card";

/*
 * Card vertical (padrão) ou horizontal. Dentro de uma GradeDeCards que virou lista, o Card fica
 * horizontal sozinho; a prop orientacao fixa a orientação. Horizontal: mídia ou ícone (CardMidia) à esquerda, cabeçalho
 * e conteúdo ocupando o resto da largura e, embaixo, o rodapé com o divisor do card (DivisorDoCard, que some antes das
 * laterais) e as ações no canto inferior direito. Com foto, a foto ocupa a altura inteira do card e o rodapé fica só na
 * coluna do texto: o divisor nunca atravessa a foto. Com ícone, o rodapé ocupa a largura inteira.
 * O título (CardTitle) tem no máximo duas linhas; o que passar termina em reticências.
 * No celular (abaixo de 640 px), o horizontal vira vertical. Cards dentro do card não
 * herdam a orientação.
 */
// classes escritas por inteiro para o Tailwind encontrá-las
const horizontal = [
  "sm:data-[orientacao=horizontal]:grid sm:data-[orientacao=horizontal]:grid-cols-[auto_minmax(0,1fr)] sm:data-[orientacao=horizontal]:content-start sm:data-[orientacao=horizontal]:gap-0",
  // qualquer filho vai para a coluna do conteúdo; mídia à esquerda, rodapé embaixo
  "sm:data-[orientacao=horizontal]:*:col-start-2",
  // mídia: coluna da esquerda, ao lado do cabeçalho e do conteúdo
  "sm:data-[orientacao=horizontal]:*:data-[slot=card-midia]:col-start-1 sm:data-[orientacao=horizontal]:*:data-[slot=card-midia]:row-start-1 sm:data-[orientacao=horizontal]:*:data-[slot=card-midia]:mb-0",
  // foto: a altura inteira do card (cabeçalho, conteúdo e rodapé), de ponta a ponta à esquerda; o divisor do rodapé
  // fica só na coluna do texto e nunca atravessa a foto
  "sm:data-[orientacao=horizontal]:*:data-[tipo=imagem]:row-span-3 sm:data-[orientacao=horizontal]:*:data-[tipo=imagem]:h-auto sm:data-[orientacao=horizontal]:*:data-[tipo=imagem]:min-h-40 sm:data-[orientacao=horizontal]:*:data-[tipo=imagem]:w-44 lg:data-[orientacao=horizontal]:*:data-[tipo=imagem]:w-56 sm:data-[orientacao=horizontal]:*:data-[tipo=imagem]:rounded-none sm:data-[orientacao=horizontal]:*:data-[tipo=imagem]:rounded-l-[inherit]",
  "sm:data-[orientacao=horizontal]:*:data-[tipo=icone]:row-span-2 sm:data-[orientacao=horizontal]:*:data-[tipo=icone]:pr-0 sm:data-[orientacao=horizontal]:*:data-[tipo=icone]:pb-6",
  // cabeçalho e conteúdo: o resto da largura, com o respiro do card
  "sm:data-[orientacao=horizontal]:*:data-[slot=card-header]:col-start-2 sm:data-[orientacao=horizontal]:*:data-[slot=card-header]:pb-6",
  "sm:data-[orientacao=horizontal]:*:data-[slot=card-content]:col-start-2 sm:data-[orientacao=horizontal]:*:data-[slot=card-content]:pb-6",
  // rodapé: embaixo, com o divisor em cima e as ações no canto inferior direito. Com foto, só na coluna do texto (a foto
  // ocupa a altura inteira à esquerda); com ícone ou sem mídia, na largura inteira do card
  "sm:data-[orientacao=horizontal]:not-has-[>[data-tipo=imagem]]:*:data-[slot=card-footer]:col-[1/-1] sm:data-[orientacao=horizontal]:*:data-[slot=card-footer]:self-end sm:data-[orientacao=horizontal]:*:data-[slot=card-footer]:mt-0 sm:data-[orientacao=horizontal]:*:data-[slot=card-footer]:justify-end sm:data-[orientacao=horizontal]:*:data-[slot=card-footer]:gap-x-2 sm:data-[orientacao=horizontal]:*:data-[slot=card-footer]:border-t-0 sm:data-[orientacao=horizontal]:*:data-[slot=card-footer]:pt-0",
  "sm:data-[orientacao=horizontal]:*:data-[slot=card-footer]:*:data-[slot=card-divisor]:block sm:data-[orientacao=horizontal]:*:data-[slot=card-footer]:*:data-[slot=card-divisor]:mb-4 sm:data-[orientacao=horizontal]:*:data-[slot=card-footer]:*:data-[slot=card-divisor]:basis-full",
].join(" ");

// forwardRef: o card pode ser o filho de um Radix com asChild (HoverCardTrigger, CollapsibleTrigger).
const Card = React.forwardRef<HTMLDivElement, React.ComponentProps<"div"> & { orientacao?: OrientacaoDoCard }>(function Card({ className, orientacao, children, ...props }, ref) {
  const daGrade = useOrientacaoDoCard();
  const o = orientacao ?? daGrade ?? "vertical";
  return (
    <div
      ref={ref}
      data-slot="card"
      data-orientacao={o}
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border",
        horizontal,
        className,
      )}
      {...props}
    >
      <SemOrientacaoHerdada>{children}</SemOrientacaoHerdada>
    </div>
  );
});

/**
 * Mídia do card: foto (tipo="imagem", de ponta a ponta) ou ícone (tipo="icone", com o respiro do card). Um ícone svg
 * direto ganha a base pela regra dos três estados, no prop `tom`:
 * - sem `tom`: informativo (ícone colorido na base cinza) no card parado; clicável (ícone colorido na base colorida)
 *   sozinho quando o card está dentro de um link ou botão, ou tem data-clicavel;
 * - "informativo", "clicavel" ou "desabilitado" (ícone cinza na base cinza) fixam o tom.
 * Vertical: no topo. Horizontal: à esquerda, na altura inteira.
 */
const TOM_DA_MIDIA = {
  auto: "[&>svg]:bg-muted [:is(a,button,[data-clicavel])_&>svg]:bg-[var(--primary-muted)] [&>svg]:text-[var(--primary-text,var(--primary))]",
  informativo: "[&>svg]:bg-muted [&>svg]:text-[var(--primary-text,var(--primary))]",
  clicavel: "[&>svg]:bg-[var(--primary-muted)] [&>svg]:text-[var(--primary-text,var(--primary))]",
  desabilitado: "[&>svg]:bg-disabled [&>svg]:text-disabled-foreground",
} as const;
function CardMidia({ className, tipo = "imagem", tom, ...props }: React.ComponentProps<"div"> & { tipo?: "imagem" | "icone"; tom?: "informativo" | "clicavel" | "desabilitado" }) {
  return (
    <div
      data-slot="card-midia"
      data-tipo={tipo}
      data-tom={tipo === "icone" ? tom ?? "auto" : undefined}
      className={cn(
        "min-w-0",
        tipo === "imagem"
          ? "-mb-6 h-40 overflow-hidden rounded-t-[inherit] [&>img]:h-full [&>img]:w-full [&>img]:object-cover"
          : cn("-mb-8 px-6 pt-6 [&>svg]:box-content [&>svg]:size-5 [&>svg]:rounded-lg [&>svg]:p-3", TOM_DA_MIDIA[tom ?? "auto"]),
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <h4
      data-slot="card-title"
      className={cn("line-clamp-2 leading-snug [overflow-wrap:anywhere]", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6 [&:last-child]:pb-6", className)}
      {...props}
    />
  );
}

/**
 * Rodapé do card: a linha da ação. As ações ficam no lado DIREITO; no celular
 * (abaixo de 640 px) e em cards pequenos, os botões ocupam a largura toda: dois botões dividem a mesma linha quando os
 * rótulos cabem, e só quando não cabem um fica embaixo do outro, o principal em cima (escreva a secundária antes da
 * principal). Do tablet em diante, lado a lado, à direita. A quebra de linha vem do theme.css (de baixo para cima). As mesmas regras do AcoesDoCard (theme.css, bloco
 * "@ds-css-puro:cards-acao"). No Card horizontal, ganha o divisor do card em cima.
 */
function CardFooter({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("mt-auto flex items-center justify-end gap-2 px-6 pb-6 [.border-t]:pt-6", className)}
      {...props}
    >
      <DivisorDoCard className="hidden" />
      {children}
    </div>
  );
}

export {
  Card,
  CardMidia,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
