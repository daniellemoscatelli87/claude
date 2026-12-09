"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

import { cn } from "./utils";
import { EtiquetaComMarcador } from "./etiqueta";

/**
 * SidePanel (painel lateral / gaveta)
 *
 * Padrão de um formulário de contato em sites e landing pages, generalizado:
 * - abre pela direita; largura total no celular, 500 px no tablet e 540 px no desktop;
 * - fundo escurecido com desfoque; cantos arredondados à esquerda a partir do tablet;
 * - três zonas: cabeçalho fixo, corpo rolável e barra de ação fixa (mais uma nota de segurança opcional, centralizada);
 * - cabeçalho e barra de ação numa faixa clara que se dissolve em degradê no conteúdo, sem linha divisória; o
 *   conteúdo rola por baixo do degradê da barra de ação (classes .ds-painel-lateral__… do theme.css);
 * - fecha por Esc, clique fora ou botão; prende o foco, trava a rolagem da página e devolve
 *   o foco ao elemento que abriu (tudo pelo Radix Dialog).
 */

type SidePanelProps = React.ComponentProps<typeof DialogPrimitive.Root>;

function SidePanel(props: SidePanelProps) {
  return <DialogPrimitive.Root data-slot="side-panel" {...props} />;
}

function SidePanelTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="side-panel-trigger" {...props} />;
}

function SidePanelClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="side-panel-close" {...props} />;
}

const widths = {
  md: "w-full sm:w-[500px] md:w-[540px]",
  lg: "w-full sm:w-[560px] md:w-[640px]",
} as const;

type SidePanelContentProps = React.ComponentProps<typeof DialogPrimitive.Content> & {
  /** Largura a partir do tablet. No celular é sempre a tela inteira. */
  width?: keyof typeof widths;
  /** Texto do botão fechar para leitores de tela. */
  closeLabel?: string;
  /** Lado de onde o painel entra. */
  side?: "right" | "left";
};

/** Contêiner do painel: overlay + caixa deslizante com as três zonas em `children`. */
function SidePanelContent({
  className,
  children,
  width = "md",
  side = "right",
  closeLabel = "Fechar",
  ...props
}: SidePanelContentProps) {
  return (
    <DialogPrimitive.Portal data-slot="side-panel-portal">
      <DialogPrimitive.Overlay
        data-slot="side-panel-overlay"
        className="fixed inset-0 z-50 bg-sobreposicao data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-300"
      />
      <DialogPrimitive.Content
        data-slot="side-panel-content"
        className={cn(
          "fixed inset-y-0 z-50 flex max-w-full flex-col overflow-hidden bg-card text-card-foreground shadow-[var(--shadow-xl)] outline-none",
          "data-[state=open]:animate-in data-[state=closed]:animate-out duration-300 ease-in-out",
          side === "right"
            ? "right-0 sm:rounded-l-xl data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right"
            : "left-0 sm:rounded-r-xl data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left",
          widths[width],
          className,
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close
          aria-label={closeLabel}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon className="h-5 w-5" aria-hidden />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

/** Cabeçalho fixo: rótulo pequeno (eyebrow), título e texto de apoio, numa faixa que se dissolve em degradê no corpo. */
function SidePanelHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-slot="side-panel-header" className={cn("ds-painel-lateral__topo relative z-10 shrink-0 px-6 pt-5 pr-14 sm:px-8 sm:pr-16", className)}>
      {eyebrow && (
        <div className="mb-2">
          {/* Etiqueta de abertura do painel: EtiquetaComMarcador no tamanho pequeno. */}
          <EtiquetaComMarcador tamanho="pequena">{eyebrow}</EtiquetaComMarcador>
        </div>
      )}
      <DialogPrimitive.Title className="text-h3 font-extrabold leading-tight tracking-[-0.025em] text-foreground sm:text-h2">
        {title}
      </DialogPrimitive.Title>
      {description ? (
        <DialogPrimitive.Description className="mt-1 text-label leading-snug text-muted-foreground sm:text-body-sm">
          {description}
        </DialogPrimitive.Description>
      ) : (
        <DialogPrimitive.Description className="sr-only">{title}</DialogPrimitive.Description>
      )}
    </div>
  );
}

/** Corpo rolável. Com a barra de ação depois dele, ganha respiro embaixo para o último campo sair de baixo do degradê. */
function SidePanelBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="side-panel-body" className={cn("ds-painel-lateral__corpo flex-1 overflow-y-auto px-6 pt-4 sm:px-8", className)} {...props} />;
}

/**
 * Barra de ação fixa na base (botão principal), sem linha em cima: a faixa espelha o cabeçalho, do transparente à cor
 * cheia, e o conteúdo rola por baixo do degradê. Só o botão recebe o clique; o degradê deixa passar rolagem e toque.
 */
function SidePanelActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="side-panel-actions" className={cn("ds-painel-lateral__acoes shrink-0 px-6 sm:px-8", className)} {...props} />;
}

/**
 * Nota discreta abaixo da barra de ação: cadeado + "Ambiente seguro.", centralizada, na mesma faixa da barra (sem
 * linha entre as duas) e sem nome de marca ao lado (classe .ds-painel-lateral__rodape do theme.css).
 */
function SidePanelFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="side-panel-footer" className={cn("ds-painel-lateral__rodape shrink-0 px-6 sm:px-8", className)} {...props} />;
}

export {
  SidePanel,
  SidePanelTrigger,
  SidePanelClose,
  SidePanelContent,
  SidePanelHeader,
  SidePanelBody,
  SidePanelActions,
  SidePanelFooter,
};
