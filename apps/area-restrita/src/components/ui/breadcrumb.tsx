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
  /**
   * Da página mais alta até a atual. A última é a página atual: ela não aparece (o título dela já está logo abaixo) e
   * só dá o nome à tela. Sem nenhuma página acima da atual, a trilha não aparece.
   */
  itens: ItemDaTrilha[];
  /**
   * "trilha": o caminho inteiro; "voltar": seta e nome da página de cima (celular e tablet);
   * "auto" (padrão): trilha a partir de 1280 px de tela e "voltar" abaixo disso.
   */
  modo?: "auto" | "trilha" | "voltar";
  /** Componente de link do roteador do produto (ex.: Link do Next.js). */
  componenteDeLink?: React.ElementType;
  /** Nome da trilha para leitores de tela (padrão: o do Breadcrumb). Dê um nome único se houver mais de uma na página. */
  rotulo?: string;
  /** Quantos níveis aparecem, no máximo (padrão 3; 1 a 3). Os anteriores entram no "…", um menu.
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
 * Trilha: o caminho até a página, montado com as peças do Breadcrumb. Regras:
 * - aparece só quando a página fica dentro de outra e a pessoa chega a ela a partir dessa outra (um item, um card, um
 *   link). Página aberta direto pelo menu não tem trilha: o menu já mostra onde a pessoa está;
 * - mostra só as páginas acima da atual, todas com link. A página atual não aparece: o título dela está logo abaixo;
 * - os itens longos depois do primeiro são cortados com reticências (até 12rem) e mostram o nome inteiro no balão do
 *   navegador; o primeiro nunca é cortado;
 * - no máximo 3 níveis (`maximo`): com mais, os primeiros entram num "…" no começo, um botão que abre o menu com os
 *   níveis escondidos, na ordem (nome "Níveis anteriores", com a dica);
 * - celular e tablet (abaixo de 1280 px, no modo "auto"): a trilha vira "voltar": a seta e o nome da página de cima,
 *   juntos num link só ("Voltar para …" para leitores de tela), no tamanho do texto pequeno;
 * - é o que o CabecalhoDaPagina usa na primeira linha.
 */
function Trilha({ itens, modo = "auto", componenteDeLink, rotulo, maximo = 3, textos, className }: TrilhaProps) {
  // A última é a página atual: fica de fora. Sem página acima dela, não há trilha.
  const caminho = itens.slice(0, -1);
  if (!caminho.length) return null;
  const tx = { voltarPara: "Voltar para", ...textos, niveisAnteriores: textos?.niveisAnteriores ?? "Níveis anteriores" };
  // No máximo `maximo` níveis à vista; os anteriores ficam no menu do "…".
  const limite = Math.max(1, maximo);
  const escondidos = caminho.length > limite ? caminho.slice(0, caminho.length - limite) : [];
  const visiveis = escondidos.length ? caminho.slice(-limite) : caminho;
  const nome = rotulo ? { "aria-label": rotulo } : {};
  const pai = caminho[caminho.length - 1]!;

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
          // Depois do primeiro, os nomes longos são cortados (o primeiro nunca).
          const meio = i > 0 || escondidos.length > 0;
          return (
            <React.Fragment key={item.rotulo + i}>
              {(i > 0 || escondidos.length > 0) && <BreadcrumbSeparator />}
              <BreadcrumbItem className="min-w-0">
                <BreadcrumbLink asChild>
                  <DestinoDaTrilha href={item.href} onClick={item.onClick} componenteDeLink={componenteDeLink} title={meio ? item.rotulo : undefined}>
                    <span data-slot="trilha-nome" className={cn(meio && "block max-w-[12rem] truncate")}>{item.rotulo}</span>
                  </DestinoDaTrilha>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );

  const voltar = (
    <Breadcrumb data-slot="trilha-voltar" className={cn("-ml-3 flex min-h-11 items-center", modo === "auto" && "xl:hidden", modo !== "auto" && className)} {...nome}>
      <DestinoDaTrilha
        href={pai.href}
        onClick={pai.onClick}
        componenteDeLink={componenteDeLink}
        aria-label={`${tx.voltarPara} ${pai.rotulo}`}
        className="group/voltar flex min-h-11 min-w-0 items-center gap-1 rounded-md pr-2 text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-md transition-colors duration-[var(--duration-fast)] group-hover/voltar:bg-accent group-active/voltar:bg-accent">
          <ArrowLeft className="size-5" />
        </span>
        <span aria-hidden className="min-w-0 truncate text-body-sm font-medium">{pai.rotulo}</span>
      </DestinoDaTrilha>
    </Breadcrumb>
  );

  if (modo === "trilha") return inteira;
  if (modo === "voltar") return voltar;
  return <div data-slot="trilha-auto" className={className}>{inteira}{voltar}</div>;
}

export { Trilha };
export type { ItemDaTrilha, TrilhaProps };
