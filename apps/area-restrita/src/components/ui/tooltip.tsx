"use client";

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { Button } from "./button";
import { cn } from "./utils";

/**
 * Tooltip e Dica: o padrão único dos balões, igual nos dois DS: todos são brancos, com borda fina e uma seta que liga
 * o balão à informação que ele explica. Fundo --popover (branco
 * no tema claro), borda de 1 px --border-strong (a --border some sobre o fundo cinza), cantos --radius-md (12 px: o token mais perto dos 10 px do modelo aprovado),
 * sombra --shadow-md e uma seta com a mesma borda fina, que aponta para o que o balão explica.
 *
 * Seis tipos, com o mesmo desenho:
 * 1. Dica curta (`Dica`, variante "curta", o padrão): uma linha, o nome de um botão só de ícone ou um dado rápido.
 * 2. Dica longa (`Dica variante="longa"`): até 3 linhas de explicação, sem botões nem links dentro.
 * 3. Tooltip informacional (`TooltipInformacional`, em tooltip-informacional.tsx): cartão com título, números e ação,
 *    abre no clique ou toque e fecha no X.
 * 4. Tooltip de gráfico (`DicaDeGrafico`, em dica-de-grafico.tsx): o valor do ponto ou da barra, com a cor da série.
 * 5. Tooltip do avatar (`DicaDeAvatar`): nome e papel da pessoa.
 * 6. Tooltip do menu da conta (`MenuDaConta`, em menu-da-conta.tsx): cabeçalho cinza claro com nome e e-mail e, embaixo,
 *    a lista de links da conta, sem divisórias; abre no clique ou toque no avatar.
 * E o motivo do botão desabilitado (`BotaoComMotivo`): o botão cinza mostra por que está bloqueado numa dica.
 *
 * Regras de todos: abrem ao passar o mouse e no foco do teclado; no toque, abrem ao tocar e fecham ao tocar fora (o
 * Tooltip do Radix não abre no toque; este abre: `abrirNoToque`, ligado por padrão); Esc fecha; nunca o balão do
 * navegador (atributo title); a informação de que a pessoa precisa para seguir nunca fica só num balão.
 */

/** Desenho do balão (fundo, borda fina, cantos, sombra). Exportado para os balões que não são do Radix (gráficos). */
const classeDoBalao = "border border-[var(--border-strong)] bg-popover text-popover-foreground rounded-md shadow-[var(--shadow-md)]";

/**
 * A seta do balão: um losango com a mesma borda fina, recortado pela metade. Sobe 1 px para cobrir a borda do balão
 * onde os dois se encontram, assim a borda do balão continua pela seta sem linha no meio. 16 × 8 px.
 * Usada pelo Arrow do Radix (asChild) e, solta, pelos balões posicionados à mão (className com a posição).
 */
const SetaDoBalao = React.forwardRef<HTMLSpanElement, React.ComponentProps<"span">>(function SetaDoBalao(
  { className, style, ...props },
  ref,
) {
  // O Arrow do Radix repassa width, height, viewBox e preserveAspectRatio (feitos para um <svg>): não vão para o span.
  const { width: _w, height: _h, viewBox: _v, preserveAspectRatio: _p, ...resto } = props as React.ComponentProps<"span"> & Record<string, unknown>;
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="seta-do-balao"
      {...resto}
      className={cn("relative -top-px block h-[9px] w-4 overflow-hidden", className)}
      style={style}
    >
      <span className="absolute left-1/2 top-0 block size-[11px] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[var(--border-strong)] bg-popover" />
    </span>
  );
});

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  );
}

type Toque = { ativo: boolean; alternar: (estavaAberto: boolean) => void };
const ContextoDoToque = React.createContext<Toque | null>(null);

type TooltipProps = React.ComponentProps<typeof TooltipPrimitive.Root> & {
  /** No toque (celular, tablet), abre ao tocar no gatilho e fecha ao tocar fora. Padrão: ligado. */
  abrirNoToque?: boolean;
};

function Tooltip({ open, defaultOpen, onOpenChange, abrirNoToque = true, children, ...props }: TooltipProps) {
  const [interno, setInterno] = React.useState(defaultOpen ?? false);
  const controlado = open !== undefined;
  const aberto = controlado ? open : interno;
  // Logo depois de abrir pelo toque, o próprio Radix pede para fechar (no clique do gatilho): esse pedido é ignorado.
  const segurarAte = React.useRef(0);
  const definir = React.useCallback(
    (v: boolean) => {
      if (!controlado) setInterno(v);
      onOpenChange?.(v);
    },
    [controlado, onOpenChange],
  );
  const aoMudar = React.useCallback(
    (v: boolean) => {
      if (!v && Date.now() < segurarAte.current) return;
      definir(v);
    },
    [definir],
  );
  const toque = React.useMemo<Toque>(
    () => ({
      ativo: abrirNoToque,
      alternar: (estavaAberto) => {
        segurarAte.current = Date.now() + 60;
        definir(!estavaAberto);
      },
    }),
    [abrirNoToque, definir],
  );
  return (
    <TooltipProvider>
      <ContextoDoToque.Provider value={toque}>
        <TooltipPrimitive.Root data-slot="tooltip" open={aberto} onOpenChange={aoMudar} {...props}>
          {children}
        </TooltipPrimitive.Root>
      </ContextoDoToque.Provider>
    </TooltipProvider>
  );
}

function TooltipTrigger({
  onPointerDown,
  onClick,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  const toque = React.useContext(ContextoDoToque);
  const foiToque = React.useRef(false);
  const estavaAberto = React.useRef(false);
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      onPointerDown={(e) => {
        onPointerDown?.(e);
        foiToque.current = e.pointerType === "touch" || e.pointerType === "pen";
        estavaAberto.current = /open/.test(e.currentTarget.getAttribute("data-state") ?? "");
      }}
      onClick={(e) => {
        onClick?.(e);
        if (toque?.ativo && foiToque.current) {
          foiToque.current = false;
          toque.alternar(estavaAberto.current);
        }
      }}
      {...props}
    />
  );
}

type VarianteDaDica = "curta" | "longa";

const classesDaVariante: Record<VarianteDaDica, string> = {
  // Uma linha: o nome de um botão de ícone ou um dado rápido ("Mossunguê: 390 lojas"). 14 px seminegrito.
  curta: "max-w-80 px-3 py-1 text-body-sm font-semibold leading-5",
  // Até 3 linhas de explicação, 256 px de largura no máximo. 14 px regular.
  longa: "max-w-64 px-4 py-2 text-left text-body-sm font-normal leading-5",
};

type TooltipContentProps = React.ComponentProps<typeof TooltipPrimitive.Content> & {
  /** "curta" (uma linha, padrão) ou "longa" (até 3 linhas). */
  variante?: VarianteDaDica;
  /** A seta com borda que aponta para o gatilho. Padrão: ligada. */
  seta?: boolean;
};

function TooltipContent({
  className,
  sideOffset = 4,
  collisionPadding = 8,
  variante = "curta",
  seta = true,
  children,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        data-variante={variante}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          classeDoBalao,
          "z-50 w-fit origin-(--radix-tooltip-content-transform-origin) [text-wrap:pretty]",
          "animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 motion-reduce:animate-none",
          classesDaVariante[variante],
          className,
        )}
        {...props}
      >
        {children}
        {seta && (
          <TooltipPrimitive.Arrow asChild width={16} height={9}>
            <SetaDoBalao />
          </TooltipPrimitive.Arrow>
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

type Lado = "top" | "right" | "bottom" | "left";

type DicaProps = {
  /** O texto do balão. */
  texto: React.ReactNode;
  /** O gatilho: um único elemento que recebe foco (botão, link). */
  children: React.ReactElement;
  variante?: VarianteDaDica;
  /** De que lado do gatilho o balão abre. Padrão: em cima. */
  lado?: Lado;
  alinhar?: "start" | "center" | "end";
  abrirNoToque?: boolean;
  aberto?: boolean;
  onAbertoChange?: (aberto: boolean) => void;
  className?: string;
};

/**
 * Dica (tipos 1 e 2): o jeito curto de pôr um balão num elemento.
 *   <Dica texto="Notificações"><Button size="icon" aria-label="Notificações"><Bell /></Button></Dica>
 *   <Dica variante="longa" texto="Buscas feitas por pessoas da sua região que combinam com peças da sua loja.">…</Dica>
 * O gatilho precisa ter nome próprio (aria-label ou texto): a dica repete o nome para quem vê, não o substitui.
 */
function Dica({ texto, children, variante = "curta", lado = "top", alinhar, abrirNoToque, aberto, onAbertoChange, className }: DicaProps) {
  return (
    <Tooltip abrirNoToque={abrirNoToque} open={aberto} onOpenChange={onAbertoChange}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={lado} align={alinhar} variante={variante} className={className}>
        {texto}
      </TooltipContent>
    </Tooltip>
  );
}

const iniciaisDe = (nome: string) => nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

type DicaDeAvatarProps = {
  nome: string;
  /** Papel da pessoa ("CTO @ TechBR", "Loja parceira"). */
  papel?: React.ReactNode;
  /** Foto (36 px no balão). Sem ela, as iniciais. */
  foto?: string;
  children: React.ReactElement;
  lado?: Lado;
  abrirNoToque?: boolean;
  onAbertoChange?: (aberto: boolean) => void;
  /** Recalcula a posição a cada quadro (gatilho que se mexe, como avatares em órbita). */
  acompanhar?: boolean;
};

/** Tipo 5, tooltip do avatar: ao passar o mouse, focar ou tocar no avatar, a foto, o nome e o papel da pessoa. */
function DicaDeAvatar({ nome, papel, foto, children, lado = "top", abrirNoToque, onAbertoChange, acompanhar }: DicaDeAvatarProps) {
  return (
    <Tooltip abrirNoToque={abrirNoToque} onOpenChange={onAbertoChange}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side={lado}
        data-tipo="avatar"
        updatePositionStrategy={acompanhar ? "always" : undefined}
        className="flex max-w-72 items-center gap-3 px-3 py-2 font-normal"
      >
        {foto ? (
          <img src={foto} alt="" className="size-9 shrink-0 rounded-full object-cover" />
        ) : (
          <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-label font-bold text-muted-foreground">
            {iniciaisDe(nome)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-body-sm font-semibold leading-5 text-foreground">{nome}</span>
          {papel && <span className="block text-label leading-4 text-muted-foreground">{papel}</span>}
        </span>
      </TooltipContent>
    </Tooltip>
  );
}

// Desenho do botão bloqueado: o mesmo cinza do desabilitado do Button (--disabled), mas o botão continua recebendo o
// mouse, o foco e o toque, para mostrar o motivo.
const classeDoBloqueado =
  "cursor-not-allowed shadow-none border-transparent bg-disabled text-disabled-foreground hover:bg-disabled hover:text-disabled-foreground dark:bg-disabled dark:hover:bg-disabled dark:border-transparent";
const classeDoBloqueadoSemFundo = "cursor-not-allowed bg-transparent text-disabled-foreground hover:bg-transparent hover:text-disabled-foreground dark:hover:bg-transparent no-underline hover:no-underline";

type BotaoComMotivoProps = React.ComponentProps<typeof Button> & {
  /**
   * Por que o botão está bloqueado ("Para apagar, primeiro deixe a pesquisa offline."). Com motivo, o botão fica cinza,
   * não faz nada no clique e mostra o motivo numa dica ao passar o mouse, focar ou tocar. Sem motivo (null), é o Button
   * de sempre.
   */
  motivo?: React.ReactNode | null;
  ladoDoMotivo?: Lado;
  /** "longa" (padrão, até 3 linhas) ou "curta". */
  varianteDoMotivo?: VarianteDaDica;
};

/**
 * Motivo do botão desabilitado: no botão cinza (desabilitado), a mensagem aparece num tooltip padrão ao passar o
 * mouse. Um botão desabilitado de verdade (disabled) não recebe o mouse
 * nem o foco; este usa aria-disabled: continua na ordem do Tab, abre a dica no foco, no mouse e no toque, ignora o
 * clique (inclusive o envio de formulário) e liga o motivo ao botão por aria-describedby, para o leitor de tela.
 * Use quando a pessoa não pode fazer a ação agora por um motivo que ela mesma resolve em outro lugar. Para campos
 * obrigatórios, o botão fica ativo e a mensagem aparece embaixo depois do toque (MensagemDeErro).
 */
const BotaoComMotivo = React.forwardRef<HTMLButtonElement, BotaoComMotivoProps>(function BotaoComMotivo(
  { motivo, ladoDoMotivo = "top", varianteDoMotivo = "longa", onClick, className, "aria-describedby": descritos, ...props },
  ref,
) {
  const id = React.useId();
  if (motivo == null || motivo === false || motivo === "") {
    return <Button ref={ref} onClick={onClick} className={className} aria-describedby={descritos} {...props} />;
  }
  const idDoMotivo = `${id}-motivo`;
  const semFundo = props.variant === "ghost" || props.variant === "link";
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            ref={ref}
            {...props}
            disabled={false}
            aria-disabled
            data-bloqueado=""
            aria-describedby={[idDoMotivo, descritos].filter(Boolean).join(" ")}
            onClick={(e) => e.preventDefault()}
            className={cn(semFundo ? classeDoBloqueadoSemFundo : classeDoBloqueado, className)}
          />
        </TooltipTrigger>
        <TooltipContent side={ladoDoMotivo} variante={varianteDoMotivo}>
          {motivo}
        </TooltipContent>
      </Tooltip>
      <span id={idDoMotivo} hidden>
        {motivo}
      </span>
    </>
  );
});

export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  Dica,
  DicaDeAvatar,
  BotaoComMotivo,
  SetaDoBalao,
  classeDoBalao,
};
export type { DicaProps, DicaDeAvatarProps, BotaoComMotivoProps, VarianteDaDica };
