"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import { cn } from "./utils";
import { Sobreposicao, SobreposicaoFechar, SobreposicaoConteudo, SobreposicaoCabecalho, SobreposicaoCorpo, SobreposicaoRodape } from "./sobreposicao";

/**
 * SidePanel (painel lateral / gaveta): o modelo "lateral" da Sobreposição (ui/sobreposicao.tsx), com nomes próprios.
 *
 * Padrão de um formulário de contato em sites e landing pages, generalizado:
 * - abre pela direita; largura total no celular, 500 px no tablet e 540 px no desktop;
 * - fundo escurecido com desfoque; cantos arredondados à esquerda a partir do tablet;
 * - três zonas: cabeçalho fixo, corpo rolável e barra de ação fixa (mais uma nota de segurança opcional, centralizada);
 * - cabeçalho e barra de ação numa faixa clara que se dissolve em degradê no conteúdo, sem linha divisória; o
 *   conteúdo rola por baixo do degradê da barra de ação (classes .ds-painel-lateral__… do theme.css);
 * - fecha por Esc, clique fora ou botão; prende o foco, trava a rolagem da página e devolve
 *   o foco ao elemento que abriu (tudo pelo Radix Dialog); com confirmarAoFechar, pergunta antes de fechar;
 * - o cabeçalho pode encolher ao rolar (compactOnScroll), ficando só o conteúdo extra (por exemplo, o progresso).
 */

type SidePanelProps = React.ComponentProps<typeof Sobreposicao>;

/** Raiz. Aceita também confirmarAoFechar e bloquearFechamento (da Sobreposição). */
function SidePanel(props: SidePanelProps) {
  return <Sobreposicao {...props} />;
}

function SidePanelTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="side-panel-trigger" {...props} />;
}

/** Fecha o painel (respeita a confirmação e o bloqueio da raiz). */
function SidePanelClose(props: React.ComponentProps<typeof SobreposicaoFechar>) {
  return <SobreposicaoFechar data-slot="side-panel-close" {...props} />;
}

type SidePanelContentProps = Omit<React.ComponentProps<typeof SobreposicaoConteudo>, "modelo" | "lado" | "larguraDoLateral" | "rotuloFechar"> & {
  /** Largura a partir do tablet. No celular é sempre a tela inteira. */
  width?: "md" | "lg";
  /** Texto do botão fechar para leitores de tela. */
  closeLabel?: string;
  /** Lado de onde o painel entra. */
  side?: "right" | "left";
};

/** Contêiner do painel: o modelo "lateral" da Sobreposição, com as zonas em `children`. */
function SidePanelContent({ width = "md", side = "right", closeLabel = "Fechar", ...props }: SidePanelContentProps) {
  return (
    <SobreposicaoConteudo
      data-slot="side-panel-content"
      modelo="lateral"
      lado={side === "right" ? "direita" : "esquerda"}
      larguraDoLateral={width}
      rotuloFechar={closeLabel}
      {...props}
    />
  );
}

/**
 * Cabeçalho fixo: etiqueta (P no celular, M a partir de 640 px), título (20 px no celular, 32 px a partir de 640 px),
 * texto de apoio e um conteúdo extra opcional em `children` (por exemplo, o progresso de um cadastro). Com
 * `compactOnScroll`, encolhe quando a pessoa rola o corpo e fica só o conteúdo extra.
 */
function SidePanelHeader({
  eyebrow,
  title,
  description,
  compactOnScroll,
  children,
  className,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  compactOnScroll?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <SobreposicaoCabecalho data-slot="side-panel-header" etiqueta={eyebrow} titulo={title} descricao={description} compactarAoRolar={compactOnScroll} className={className}>
      {children}
    </SobreposicaoCabecalho>
  );
}

/** Corpo rolável. Com a barra de ação depois dele, ganha respiro embaixo para o último campo sair de baixo do degradê. */
const SidePanelBody = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(function SidePanelBody(props, ref) {
  return <SobreposicaoCorpo ref={ref} data-slot="side-panel-body" {...props} />;
});

/**
 * Barra de ação fixa na base (botão principal), sem linha em cima: a faixa espelha o cabeçalho, do transparente à cor
 * cheia, e o conteúdo rola por baixo do degradê. Só o botão recebe o clique; o degradê deixa passar rolagem e toque.
 */
function SidePanelActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="side-panel-actions" className={cn("ds-painel-lateral__acoes shrink-0 px-4 sm:px-8", className)} {...props} />;
}

/**
 * Nota discreta abaixo da barra de ação: cadeado + "Ambiente seguro.", centralizada, na mesma faixa da barra (sem
 * linha entre as duas) e sem nome de marca ao lado (classe .ds-painel-lateral__rodape do theme.css).
 */
function SidePanelFooter(props: React.ComponentProps<"div">) {
  return <SobreposicaoRodape data-slot="side-panel-footer" {...props} />;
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
