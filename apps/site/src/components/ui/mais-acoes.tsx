"use client";

import * as React from "react";
import { EllipsisVertical } from "lucide-react";
import { cn } from "./utils";
import { Button, buttonVariants } from "./button";
import { Dica } from "./tooltip";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./dialog";
import { Command, CommandGroup, CommandItem, CommandList } from "./command";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "./alert-dialog";

/**
 * Mais ações (BotaoMaisAcoes e JanelaDeAcoes): as ações complementares de uma página ou de uma área grande, numa
 * janela no estilo da busca do DS (Dialog + Command). O mesmo componente e a mesma API nos dois design systems.
 *
 * Quando usar: ações que valem para a página toda (exportar, importar, arquivar, excluir em lote) e que não cabem
 * nos dois botões da área: o CabecalhoDaPagina usa este botão, no topo e na barra flutuante do celular. Para as ações
 * de um card, de uma linha de lista ou de tabela, use o BotaoDeAcoes (menu preso ao próprio item).
 *
 * - BotaoMaisAcoes: o botão com os três pontinhos (o mesmo sinal de "mais ações" do DS) que abre a janela.
 *   forma "botao" (padrão): botão secundário com o texto "Mais ações"; "icone": só os pontinhos, redondo, com o nome
 *   na dica e para leitores de tela; "redondo": 48 px, com sombra, para barras flutuantes.
 * - JanelaDeAcoes: a janela, para quando o gatilho é outro (aberta e onAbertaChange controlados).
 * - Janela: título, uma linha de 48 px por ação (ícone e texto), a escolhida em cinza, como na busca; destrutivas por
 *   último, depois de uma linha, na cor de erro. Centralizada perto do alto no tablet e no computador (com a dica do
 *   teclado no pé); folha presa à base, na largura toda, no celular (abaixo de 768 px), com a área segura.
 * - Teclado: a lista recebe o foco ao abrir; setas, Home e End andam; Enter escolhe; Esc ou o X fecham. O foco fica na
 *   janela e volta ao botão que a abriu, também depois da confirmação.
 * - confirmacao: antes de executar, abre a confirmação (AlertDialog do DS); nas destrutivas, o botão de confirmar fica
 *   na cor de erro.
 */

type AcaoDaLista = {
  rotulo: string;
  /** Ícone Lucide antes do texto (decorativo). */
  icone?: React.ReactNode;
  onSelect?: () => void;
  /** Link: a linha aciona o link (com o componente de link do produto, se houver). */
  href?: string;
  /** Apagar, excluir: cor de erro, por último, depois de uma linha. */
  destrutiva?: boolean;
  /** Pede confirmação antes de executar onSelect (obrigatória nas ações destrutivas que não se desfazem). */
  confirmacao?: { titulo: string; descricao?: string; confirmar?: string };
  desabilitada?: boolean;
};

type TextosDaJanela = {
  /** Dica do teclado no pé da janela (tablet e computador). */
  dica?: string;
  cancelar?: string;
};

type JanelaDeAcoesProps = {
  aberta: boolean;
  onAbertaChange: (aberta: boolean) => void;
  acoes: AcaoDaLista[];
  /** Título da janela. Padrão: "Mais ações". */
  titulo?: string;
  /** Texto para leitores de tela (por exemplo, "Ações da página Peças"). */
  descricao?: string;
  componenteDeLink?: React.ElementType;
  /** Elemento que recebe o foco quando a janela (e a confirmação) fecham. Padrão: o que tinha o foco ao abrir. */
  gatilho?: React.RefObject<HTMLElement | null>;
  textos?: TextosDaJanela;
};

/* Linha da lista: o mesmo desenho das linhas da busca do DS (48 px, cinza quando escolhida pelo teclado ou pelo mouse). */
const CLASSE_DA_LINHA = "min-h-12 gap-3 px-3 py-2 text-body-sm font-medium text-foreground data-[selected=true]:bg-muted data-[selected=true]:text-foreground";

function JanelaDeAcoes({ aberta, onAbertaChange, acoes, titulo = "Mais ações", descricao, componenteDeLink, gatilho, textos }: JanelaDeAcoesProps) {
  const tx = { dica: "↑ ↓ para andar · Enter para escolher · Esc para fechar", cancelar: "Cancelar", ...textos };
  // Caixa em volta do Command: a lista do DS não repassa ref, então ela é encontrada aqui dentro.
  const caixa = React.useRef<HTMLDivElement>(null);
  const lista = () => caixa.current?.querySelector<HTMLElement>("[cmdk-list]") ?? null;
  const [selecionado, setSelecionado] = React.useState("acao-0");
  const [pendente, setPendente] = React.useState<AcaoDaLista | null>(null);
  const vaiConfirmar = React.useRef(false);
  const anterior = React.useRef<HTMLElement | null>(null);
  const descricaoId = React.useId();
  const devolverFoco = () => {
    const alvo = gatilho?.current ?? anterior.current;
    if (alvo?.isConnected) { alvo.focus(); return true; }
    return false;
  };

  React.useEffect(() => {
    if (!aberta) return;
    if (!gatilho) anterior.current = document.activeElement as HTMLElement | null;
    setSelecionado(`acao-${Math.max(0, acoes.findIndex((a) => !a.desabilitada))}`);
  }, [aberta]); // eslint-disable-line react-hooks/exhaustive-deps

  // O foco fica na lista e a linha escolhida (cinza) mostra onde ele está, como na busca.
  // A lista é o elemento com foco (listbox, alcançável pelo Tab): aria-activedescendant aponta a opção escolhida, como
  // no campo da busca. O cmdk escreve tabIndex -1 na lista, por isso os dois atributos vão direto no elemento.
  React.useEffect(() => {
    if (!aberta) return;
    const id = requestAnimationFrame(() => {
      const el = lista();
      if (!el) return;
      el.tabIndex = 0;
      const opcao = el.querySelector('[cmdk-item][data-selected="true"]')?.id;
      if (opcao) el.setAttribute("aria-activedescendant", opcao); else el.removeAttribute("aria-activedescendant");
    });
    return () => cancelAnimationFrame(id);
  }, [aberta, selecionado]);

  const escolher = (a: AcaoDaLista, i: number) => {
    // Link: o próprio link é acionado (o roteador do produto cuida da navegação).
    if (a.href && !a.confirmacao) { lista()?.querySelector<HTMLElement>(`[data-acao-link="${i}"]`)?.click(); onAbertaChange(false); return; }
    if (a.confirmacao) { vaiConfirmar.current = true; onAbertaChange(false); window.setTimeout(() => setPendente(a), 0); return; }
    onAbertaChange(false);
    a.onSelect?.();
  };

  const linha = (a: AcaoDaLista, i: number) => {
    const L = componenteDeLink ?? "a";
    return (
      <CommandItem
        key={`acao-${i}`}
        value={`acao-${i}`}
        disabled={a.desabilitada}
        onSelect={() => escolher(a, i)}
        className={cn(CLASSE_DA_LINHA, a.destrutiva && "text-destructive data-[selected=true]:text-destructive [&_svg]:!text-destructive")}
      >
        {a.icone && <span aria-hidden className="flex size-5 shrink-0 items-center justify-center [&>svg]:size-4">{a.icone}</span>}
        {a.href && !a.confirmacao ? (
          <L href={a.href} tabIndex={-1} data-acao-link={i} className="pointer-events-none min-w-0 flex-1 truncate">{a.rotulo}</L>
        ) : (
          <span className="min-w-0 flex-1 truncate">{a.rotulo}</span>
        )}
      </CommandItem>
    );
  };
  const comuns = acoes.map((a, i) => [a, i] as const).filter(([a]) => !a.destrutiva);
  const destrutivas = acoes.map((a, i) => [a, i] as const).filter(([a]) => a.destrutiva);

  return (
    <>
      <Dialog open={aberta} onOpenChange={onAbertaChange}>
        <DialogContent
          data-slot="janela-de-acoes"
          aria-describedby={descricao ? descricaoId : undefined}
          onOpenAutoFocus={(e) => { e.preventDefault(); lista()?.focus(); }}
          onCloseAutoFocus={(e) => {
            // Com confirmação a caminho, o foco vai para a confirmação (e volta ao botão quando ela fechar).
            if (vaiConfirmar.current) { e.preventDefault(); vaiConfirmar.current = false; return; }
            if (devolverFoco()) e.preventDefault();
          }}
          className={cn(
            "top-[12vh] translate-y-0 gap-0 overflow-hidden bg-popover p-0 text-popover-foreground backdrop-blur-xl md:max-w-md",
            // Celular: folha presa à base, na largura toda, subindo.
            "max-md:top-auto max-md:bottom-0 max-md:left-0 max-md:max-w-none max-md:translate-x-0 max-md:rounded-b-none max-md:border-x-0 max-md:border-b-0 max-md:pb-[env(safe-area-inset-bottom)]",
            "max-md:data-[state=open]:zoom-in-100 max-md:data-[state=closed]:zoom-out-100 max-md:data-[state=open]:slide-in-from-bottom-8 max-md:data-[state=closed]:slide-out-to-bottom-8",
          )}
        >
          <div className="flex h-14 items-center border-b border-border pl-4 pr-14">
            <DialogTitle className="truncate text-body-sm font-semibold leading-5 text-foreground">{titulo}</DialogTitle>
          </div>
          {descricao && <DialogDescription id={descricaoId} className="sr-only">{descricao}</DialogDescription>}
          <div ref={caixa}>
            <Command loop value={selecionado} onValueChange={setSelecionado} className="rounded-none bg-transparent">
              <CommandList label={titulo} className="max-h-[min(60vh,28rem)] px-2 py-2 outline-none">
                <CommandGroup className="p-0">{comuns.map(([a, i]) => linha(a, i))}</CommandGroup>
                {destrutivas.length > 0 && (
                  <CommandGroup className={cn("p-0", comuns.length > 0 && "mt-2 border-t border-border pt-2")}>{destrutivas.map(([a, i]) => linha(a, i))}</CommandGroup>
                )}
              </CommandList>
            </Command>
          </div>
          <div className="hidden items-center justify-end border-t border-border bg-muted/40 px-4 py-2 text-caption text-muted-foreground md:flex">
            <span>{tx.dica}</span>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmação das ações que pedem confirmação. */}
      <AlertDialog open={!!pendente} onOpenChange={(v) => { if (!v) setPendente(null); }}>
        <AlertDialogContent onCloseAutoFocus={(e) => { if (devolverFoco()) e.preventDefault(); }}>
          <AlertDialogHeader>
            <AlertDialogTitle>{pendente?.confirmacao?.titulo}</AlertDialogTitle>
            {pendente?.confirmacao?.descricao && <AlertDialogDescription>{pendente.confirmacao.descricao}</AlertDialogDescription>}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{tx.cancelar}</AlertDialogCancel>
            <AlertDialogAction
              className={pendente?.destrutiva ? buttonVariants({ variant: "destructive" }) : undefined}
              onClick={() => { const a = pendente; setPendente(null); a?.onSelect?.(); }}
            >
              {pendente?.confirmacao?.confirmar ?? pendente?.rotulo}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

type BotaoMaisAcoesProps = {
  acoes: AcaoDaLista[];
  /** Nome do botão (visível na forma "botao"; dica e leitores de tela nas outras). Padrão: "Mais ações". */
  rotulo?: string;
  /** "botao" (padrão): secundário com texto; "icone": só os pontinhos, redondo; "redondo": 48 px com sombra, para barras flutuantes. */
  forma?: "botao" | "icone" | "redondo";
  /** Título da janela. Padrão: o rotulo. */
  titulo?: string;
  /** Texto da janela para leitores de tela. */
  descricao?: string;
  componenteDeLink?: React.ElementType;
  desabilitado?: boolean;
  textos?: TextosDaJanela;
  className?: string;
};

function BotaoMaisAcoes({ acoes, rotulo = "Mais ações", forma = "botao", titulo, descricao, componenteDeLink, desabilitado, textos, className }: BotaoMaisAcoesProps) {
  const [aberta, setAberta] = React.useState(false);
  const botao = React.useRef<HTMLButtonElement>(null);
  if (!acoes.length) return null;
  const comum = {
    ref: botao,
    type: "button" as const,
    variant: "secondary" as const,
    disabled: desabilitado,
    "aria-haspopup": "dialog" as const,
    "aria-expanded": aberta,
    onClick: () => setAberta(true),
  };
  const gatilho =
    forma === "botao" ? (
      <Button {...comum} data-slot="botao-mais-acoes" className={className}>
        <EllipsisVertical aria-hidden />
        {rotulo}
      </Button>
    ) : forma === "redondo" ? (
      <Button {...comum} data-slot="botao-mais-acoes" size="icon-lg" aria-label={rotulo} className={cn("size-12 shrink-0 bg-card shadow-[var(--shadow-lg)] backdrop-blur-md dark:bg-card", className)}>
        <EllipsisVertical aria-hidden className="size-5" />
      </Button>
    ) : (
      <Dica texto={rotulo} abrirNoToque={false}>
        <Button {...comum} data-slot="botao-mais-acoes" size="icon" aria-label={rotulo} className={className}>
          <EllipsisVertical aria-hidden />
        </Button>
      </Dica>
    );
  return (
    <>
      {gatilho}
      <JanelaDeAcoes
        aberta={aberta}
        onAbertaChange={setAberta}
        acoes={acoes}
        titulo={titulo ?? rotulo}
        descricao={descricao}
        componenteDeLink={componenteDeLink}
        gatilho={botao}
        textos={textos}
      />
    </>
  );
}

export { BotaoMaisAcoes, JanelaDeAcoes };
export type { AcaoDaLista, BotaoMaisAcoesProps, JanelaDeAcoesProps, TextosDaJanela };
