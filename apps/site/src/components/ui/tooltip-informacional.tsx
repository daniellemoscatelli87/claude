"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { X } from "lucide-react";

import { Button } from "./button";
import { classeDoBalao, SetaDoBalao } from "./tooltip";
import { cn } from "./utils";

/**
 * TooltipInformacional (tipo 3 do padrão de balões): um cartão pequeno com
 * título, números e uma ação, preso ao que foi escolhido por uma seta. O modelo é um bairro escolhido num mapa
 * ("Bairro selecionado / nome do bairro / região / quantas lojas há no bairro / quantas há para conferir /
 * Ver lojas do bairro"). Mesmo desenho dos outros balões (branco, borda fina, cantos de 12 px, sombra média, seta com
 * borda); diferente da Dica, abre no clique ou no toque e só fecha no X, no Esc ou num toque fora, porque tem ações.
 *
 * Gatilho: `gatilho` (um botão; abre e fecha ao clicar) ou `ancora` (o elemento escolhido, por exemplo o bairro do
 * mapa, quando quem abre e fecha é o próprio produto, com `aberto` e `onAbertoChange`). A âncora também pode ser um
 * retângulo calculado (`{ getBoundingClientRect }`), lido na hora: por exemplo, a área escolhida de um mapa que
 * aproxima e arrasta (o cartão abre por cima do mapa, preso a ela, `lado="bottom"`). Com `limite`, o cartão desliza só dentro de um bloco (e da tela) quando precisa se mover para caber.
 * Um balão por vez: enquanto o cartão está aberto, as dicas curtas do mesmo lugar ficam desligadas.
 * Num mapa com zoom: `acompanhar` faz o cartão seguir a área enquanto o mapa aproxima, afasta ou arrasta, e
 * `manterAbertoEm` (o bloco do mapa) deixa o cartão aberto quando a pessoa toca no mapa para mover ou dar zoom.
 * Prévia (`previa`): o mesmo cartão aberto só enquanto o mouse está sobre a área (ou o foco do teclado nela), por
 * exemplo o bairro do mapa no hover: não recebe o ponteiro (o mouse continua passando pelo mapa por baixo), não tira o
 * foco de onde está e não mostra o X; um clique (ou Enter) na área fixa o cartão, que volta a ser o normal.
 * Acessibilidade: é uma janela não modal (role="dialog") com o nome do título; ao abrir, o foco vai para o cartão; ao
 * fechar, volta ao gatilho. A informação também precisa existir fora do balão (por exemplo, a vista em lista do mapa).
 */

type NumeroDoTooltip = {
  valor: React.ReactNode;
  rotulo: React.ReactNode;
  /** Número em destaque (fundo --primary-muted, valor em --primary-text), como o "+11 para conferir". */
  destaque?: boolean;
};

/** Um retângulo calculado na hora (o mesmo formato de um elemento da página para quem posiciona o balão). */
type RetanguloDaAncora = { getBoundingClientRect: () => DOMRect };

type TooltipInformacionalProps = {
  /** Linha pequena acima do título ("Bairro selecionado"). */
  rotulo?: React.ReactNode;
  titulo: React.ReactNode;
  /** Linha abaixo do título ("Regional Sul"). */
  descricao?: React.ReactNode;
  /** Até dois números lado a lado. */
  numeros?: NumeroDoTooltip[];
  /** Ações no fim do cartão: um botão principal e, se preciso, um link. */
  acoes?: React.ReactNode;
  /** Conteúdo livre entre os números e as ações. */
  children?: React.ReactNode;
  /** O botão que abre o cartão. */
  gatilho?: React.ReactElement;
  /** Ou o elemento em que a seta aponta, quando o produto controla a abertura (`aberto`); ou um retângulo calculado
   *  (`{ getBoundingClientRect }`), por exemplo a faixa do bairro até a borda do mapa. */
  ancora?: Element | null | React.RefObject<Element | null> | RetanguloDaAncora;
  aberto?: boolean;
  abertoInicial?: boolean;
  onAbertoChange?: (aberto: boolean) => void;
  lado?: "top" | "right" | "bottom" | "left";
  /** O cartão fica dentro deste elemento (e da tela) quando precisa deslizar para caber. Padrão: só a tela. */
  limite?: Element | null;
  /** Recalcula a posição a cada quadro: o cartão segue a âncora que se mexe (mapa com zoom e arrasto). */
  acompanhar?: boolean;
  /** Toques e cliques dentro deste elemento não fecham o cartão (por exemplo, o mapa, para mover e dar zoom). */
  manterAbertoEm?: Element | null;
  alinhar?: "start" | "center" | "end";
  textoFechar?: string;
  /** Prévia no hover ou no foco: sem receber o ponteiro nem o foco e sem o X (um clique na área fixa o cartão). */
  previa?: boolean;
  className?: string;
};

function TooltipInformacional({
  rotulo, titulo, descricao, numeros, acoes, children, gatilho, ancora, aberto, abertoInicial, onAbertoChange,
  lado = "top", alinhar = "center", limite, acompanhar = false, manterAbertoEm, textoFechar = "Fechar", previa = false, className,
}: TooltipInformacionalProps) {
  const idDoTitulo = React.useId();
  const conteudo = React.useRef<HTMLDivElement | null>(null);
  // Na prévia, nem o cartão nem a moldura de posição do Radix em volta dele recebem o ponteiro: o mouse continua
  // passando pelo que está embaixo (sem isso, a moldura “rouba” o mouse e a prévia pisca).
  const previaRef = React.useRef(previa);
  previaRef.current = previa;
  const ajustarMoldura = React.useCallback(() => {
    const moldura = conteudo.current?.parentElement;
    if (moldura?.hasAttribute("data-radix-popper-content-wrapper")) moldura.style.pointerEvents = previaRef.current ? "none" : "";
  }, []);
  React.useLayoutEffect(ajustarMoldura, [previa, ajustarMoldura]);
  const refDoConteudo = React.useCallback((el: HTMLDivElement | null) => { conteudo.current = el; ajustarMoldura(); }, [ajustarMoldura]);
  const referenciaVirtual = React.useMemo(() => {
    if (!ancora) return null;
    return { current: { getBoundingClientRect: () => ("current" in ancora ? ancora.current : ancora)?.getBoundingClientRect() ?? new DOMRect() } };
  }, [ancora]);
  return (
    <PopoverPrimitive.Root open={aberto} defaultOpen={abertoInicial} onOpenChange={onAbertoChange}>
      {gatilho && <PopoverPrimitive.Trigger asChild>{gatilho}</PopoverPrimitive.Trigger>}
      {!gatilho && referenciaVirtual && <PopoverPrimitive.Anchor virtualRef={referenciaVirtual} />}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          ref={refDoConteudo}
          data-slot="tooltip-informacional"
          side={lado}
          align={alinhar}
          sideOffset={4}
          collisionPadding={8}
          collisionBoundary={limite ?? []}
          updatePositionStrategy={acompanhar ? "always" : "optimized"}
          data-previa={previa || undefined}
          onInteractOutside={(e) => { if (previa) { e.preventDefault(); return; } if (manterAbertoEm && e.target instanceof Node && manterAbertoEm.contains(e.target)) e.preventDefault(); }}
          aria-labelledby={idDoTitulo}
          tabIndex={-1}
          onOpenAutoFocus={(e) => { e.preventDefault(); if (!previa) conteudo.current?.focus({ preventScroll: true }); }}
          onCloseAutoFocus={previa ? (e) => e.preventDefault() : undefined}
          className={cn(
            classeDoBalao,
            "z-50 w-[min(18.5rem,calc(100vw-1rem))] origin-(--radix-popover-content-transform-origin) p-4 outline-none focus-visible:ring-2 focus-visible:ring-ring",
            previa && "pointer-events-none",
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 motion-reduce:animate-none",
            className,
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              {rotulo && <p className="m-0 text-body-sm text-muted-foreground">{rotulo}</p>}
              <p id={idDoTitulo} className="m-0 text-h4 font-bold leading-tight tracking-[-0.01em] text-foreground [text-wrap:pretty]">{titulo}</p>
              {descricao && <p className="m-0 mt-1 text-label text-muted-foreground">{descricao}</p>}
            </div>
            {/* Na prévia, o lugar do X fica reservado: ao fixar, o cartão não muda de tamanho. */}
            {previa ? <span aria-hidden className="-mr-2 -mt-2 size-10 shrink-0 toque:size-11 max-sm:size-11 pointer-coarse:size-11" /> : (
              <PopoverPrimitive.Close asChild>
                <Button type="button" variant="ghost" size="icon" aria-label={textoFechar} className="-mr-2 -mt-2 shrink-0 text-muted-foreground">
                  <X aria-hidden />
                </Button>
              </PopoverPrimitive.Close>
            )}
          </div>
          {numeros && numeros.length > 0 && (
            <dl className={cn("m-0 mt-4 grid gap-2", numeros.length > 1 && "grid-cols-2")}>
              {numeros.map((n, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex min-w-0 flex-col-reverse rounded-md border px-3 py-2",
                    n.destaque ? "border-transparent bg-primary-muted" : "border-border bg-muted/50",
                  )}
                >
                  <dt className={cn("text-label leading-4", n.destaque ? "text-primary-text" : "text-muted-foreground")}>{n.rotulo}</dt>
                  <dd className={cn("m-0 text-h4 font-bold leading-tight tabular-nums", n.destaque ? "text-primary-text" : "text-foreground")}>{n.valor}</dd>
                </div>
              ))}
            </dl>
          )}
          {children && <div className="mt-4">{children}</div>}
          {acoes && <div className="mt-4 flex flex-col items-stretch gap-3">{acoes}</div>}
          <PopoverPrimitive.Arrow asChild width={16} height={9}>
            <SetaDoBalao />
          </PopoverPrimitive.Arrow>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

export { TooltipInformacional };
export type { TooltipInformacionalProps, NumeroDoTooltip, RetanguloDaAncora };
