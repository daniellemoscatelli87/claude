import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ArrowLeft, ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "./utils";
import { Button } from "./button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu";
import { Dica } from "./tooltip";

function Breadcrumb({ ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="Trilha de navegação" data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "text-muted-foreground flex flex-wrap items-center gap-1 text-body-sm break-words",
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn("hover:text-foreground transition-colors toque:inline-flex toque:min-h-11 toque:min-w-11 toque:items-center toque:justify-center", className)}
      {...props}
    />
  );
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("text-foreground font-medium", className)}
      {...props}
    />
  );
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("text-muted-foreground/50 [&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex size-9 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontal className="size-4" />
      <span className="sr-only">Mais páginas</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};

/* ── Trilha (o breadcrumb montado a partir de uma lista) ─────────────────────────────────────── */
type ItemDaTrilha = {
  rotulo: string;
  href?: string;
  onClick?: () => void;
};

type TrilhaProps = {
  /** Da página mais alta até a atual: a última é a página atual (sem link, com aria-current). */
  itens: ItemDaTrilha[];
  /**
   * "trilha": a trilha inteira; "voltar": seta para a página de cima e o nome da página atual (celular e tablet);
   * "auto" (padrão): trilha a partir de 1280 px de tela e "voltar" abaixo disso.
   */
  modo?: "auto" | "trilha" | "voltar";
  /** Componente de link do roteador do produto (ex.: Link do Next.js). */
  componenteDeLink?: React.ElementType;
  /** Nome da trilha para leitores de tela (padrão: o do Breadcrumb). Dê um nome único se houver mais de uma na página. */
  rotulo?: string;
  /** Quantos níveis aparecem, no máximo (padrão 3, contando a página atual; 1 a 3). Os anteriores entram no "…", um menu.
   *  O CabecalhoDaPagina baixa para 2 e para 1 quando falta espaço ao lado das ações. */
  maximo?: number;
  textos?: { voltarPara?: string; niveisAnteriores?: string };
  className?: string;
};

/** Link ou botão de um item da trilha (com href, o link do produto; sem href, um botão com onClick). */
const DestinoDaTrilha = React.forwardRef<HTMLElement, { href?: string; onClick?: () => void; componenteDeLink?: React.ElementType; children: React.ReactNode } & Omit<React.HTMLAttributes<HTMLElement>, "onClick">>(
  function DestinoDaTrilha({ href, onClick, componenteDeLink, children, ...props }, ref) {
    if (href) {
      const L = componenteDeLink ?? "a";
      return <L ref={ref} href={href} onClick={onClick} {...props}>{children}</L>;
    }
    return <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onClick} {...props}>{children}</button>;
  },
);

/**
 * Trilha: o caminho até a página atual, montado com as peças do Breadcrumb. Regras:
 * - a última é a página atual: sem link, em --foreground, com aria-current="page";
 * - os itens do meio longos são cortados com reticências (até 12rem) e mostram o nome inteiro no balão do navegador; o
 *   primeiro e o último nunca são cortados;
 * - no máximo 3 níveis (`maximo`): com mais, os primeiros entram num "…" no começo ("… › Página 1 › Página 2 ›
 *   Página 3"), um botão que abre o menu com os níveis escondidos, na ordem (nome "Níveis anteriores", com a dica);
 * - aparece sempre: numa página de primeiro nível, a área (ou o início) e a página atual ("Painel › Peças");
 * - celular e tablet (abaixo de 1280 px, no modo "auto"): a trilha vira "voltar": seta para a página de cima (nome
 *   "Voltar para …") e o nome da página atual ao lado (escondido dos leitores de tela, que já leem o título); sem
 *   página de cima, só o nome da página;
 * - é o que o CabecalhoDaPagina usa na primeira linha.
 */
function Trilha({ itens, modo = "auto", componenteDeLink, rotulo, maximo = 3, textos, className }: TrilhaProps) {
  if (!itens.length) return null;
  const tx = { voltarPara: "Voltar para", ...textos, niveisAnteriores: textos?.niveisAnteriores ?? "Níveis anteriores" };
  // No máximo `maximo` níveis à vista; os anteriores ficam no menu do "…".
  const limite = Math.max(1, maximo);
  const escondidos = itens.length > limite ? itens.slice(0, itens.length - limite) : [];
  const visiveis = escondidos.length ? itens.slice(-limite) : itens;
  const nome = rotulo ? { "aria-label": rotulo } : {};
  const pai = itens.length > 1 ? itens[itens.length - 2] : undefined;
  const atual = itens[itens.length - 1]!;

  const inteira = (
    <Breadcrumb data-slot="trilha" className={cn(modo === "auto" && "max-xl:hidden", modo !== "auto" && className)} {...nome}>
      <BreadcrumbList>
        {escondidos.length > 0 && (
          <BreadcrumbItem data-slot="trilha-niveis-escondidos">
            <DropdownMenu>
              <Dica texto={tx.niveisAnteriores} abrirNoToque={false}>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="ghost" size="icon" aria-label={tx.niveisAnteriores} className="-mx-2 size-8 text-muted-foreground hover:text-foreground toque:size-11">
                    <BreadcrumbEllipsis className="size-auto" />
                  </Button>
                </DropdownMenuTrigger>
              </Dica>
              <DropdownMenuContent align="start" className="min-w-48 max-w-80">
                {escondidos.map((item, i) => (
                  <DropdownMenuItem key={item.rotulo + i} asChild={!!item.href} onSelect={item.href ? undefined : item.onClick} className="toque:min-h-11">
                    {item.href ? <DestinoDaTrilha href={item.href} onClick={item.onClick} componenteDeLink={componenteDeLink}>{item.rotulo}</DestinoDaTrilha> : item.rotulo}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </BreadcrumbItem>
        )}
        {visiveis.map((item, i) => {
          const ultimo = i === visiveis.length - 1;
          const meio = (i > 0 || escondidos.length > 0) && !ultimo;
          return (
            <React.Fragment key={item.rotulo + i}>
              {(i > 0 || escondidos.length > 0) && <BreadcrumbSeparator />}
              <BreadcrumbItem className="min-w-0">
                {ultimo ? (
                  <BreadcrumbPage>{item.rotulo}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <DestinoDaTrilha href={item.href} onClick={item.onClick} componenteDeLink={componenteDeLink} title={meio ? item.rotulo : undefined}>
                      <span className={cn(meio && "block max-w-[12rem] truncate")}>{item.rotulo}</span>
                    </DestinoDaTrilha>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );

  const voltar = pai ? (
    <Breadcrumb data-slot="trilha-voltar" className={cn("-ml-3 flex min-h-11 items-center gap-2", modo === "auto" && "xl:hidden", modo !== "auto" && className)} {...nome}>
      <Button asChild variant="ghost" size="icon-lg" className="shrink-0 text-foreground">
        <DestinoDaTrilha href={pai.href} onClick={pai.onClick} componenteDeLink={componenteDeLink} aria-label={`${tx.voltarPara} ${pai.rotulo}`}>
          <ArrowLeft aria-hidden className="size-5" />
        </DestinoDaTrilha>
      </Button>
      <span aria-hidden className="min-w-0 truncate text-body-lg font-semibold text-foreground">{atual.rotulo}</span>
    </Breadcrumb>
  ) : (
    // Sem página de cima (página de primeiro nível sem área): só o nome da página, na mesma altura, sem seta.
    <div data-slot="trilha-voltar" className={cn("flex min-h-11 items-center", modo === "auto" && "xl:hidden", modo !== "auto" && className)}>
      <span aria-hidden className="min-w-0 truncate text-body-lg font-semibold text-foreground">{atual.rotulo}</span>
    </div>
  );

  if (modo === "trilha") return inteira;
  if (modo === "voltar") return voltar;
  return <div data-slot="trilha-auto" className={className}>{inteira}{voltar}</div>;
}

export { Trilha };
export type { ItemDaTrilha, TrilhaProps };
