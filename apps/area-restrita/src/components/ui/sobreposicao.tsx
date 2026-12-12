"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

import { cn, semViuvasNos } from "./utils";
import { EtiquetaComMarcador } from "./etiqueta";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./alert-dialog";

/**
 * Sobreposição: os quatro modelos de janela que abrem sobre a página sem tirar a pessoa de onde ela está.
 *
 * Um componente só, com a mesma anatomia nos quatro modelos; o que muda é onde a caixa aparece e o tamanho dela:
 * - "grande": janela no centro, 840 px de largura, com margem em volta e a página de origem aparecendo atrás.
 *   "extra-grande": a mesma janela com 1200 px de largura e até quase a tela toda de altura, para conteúdos largos
 *   (tabelas, comparações, análises).
 * - "tela-cheia": ocupa a tela inteira; para jornadas longas e imersivas (cadastros em etapas, editores).
 * - "lateral": painel que entra pela direita (ou esquerda), com a página visível ao lado; para tarefas
 *   complementares (contato, edição de um registro, filtros). É o mesmo desenho do SidePanel (ui/side-panel.tsx).
 * - "inferior": folha que sobe da parte de baixo e pode ocupar quase a tela toda; tem uma alça para arrastar e
 *   fechar. No computador fica centralizada, com 640 px.
 *
 * Troca de modelo pela tela: `modeloNoCelular` usa outro modelo abaixo de 1024 px (celular e tablet). Exemplo: o
 * cadastro em etapas abre na janela grande no computador e no painel lateral (tela inteira) no celular.
 *
 * Anatomia (sempre nesta ordem):
 *   SobreposicaoCabecalho  fixo. Etiqueta (opcional), título (obrigatório), descrição (opcional), botão fechar
 *                          (sempre) e um conteúdo extra opcional (por exemplo, a barra de progresso de um cadastro).
 *                          Com `compactarAoRolar`, encolhe quando a pessoa rola o corpo: some a etiqueta, o título,
 *                          a descrição e o que estiver em SobreposicaoRecolhivel; fica só o conteúdo extra (a barra e
 *                          o nome da etapa). Volta ao tamanho cheio quando a pessoa volta ao topo.
 *   SobreposicaoCorpo      a única área que rola.
 *   SobreposicaoAcoes      fixa na base (opcional): a ação principal à direita, a secundária antes dela.
 *   SobreposicaoRodape     nota discreta embaixo das ações (opcional), como "Ambiente seguro.".
 *
 * Comportamento (Radix Dialog): fundo escurecido com desfoque, foco preso dentro da caixa, rolagem da página travada,
 * fecha por Esc, clique fora ou no X e devolve o foco a quem abriu. Com `confirmarAoFechar` (dados preenchidos,
 * alterações não salvas), qualquer forma de fechar pergunta antes ("Sair sem salvar?"); com `bloquearFechamento`
 * (um envio em andamento), nenhuma fecha até terminar. Movimento pelos tokens do DS; com "menos movimento", a caixa
 * aparece sem deslizar e o cabeçalho encolhe sem animação.
 */

export type ModeloDeSobreposicao = "grande" | "extra-grande" | "tela-cheia" | "lateral" | "inferior";

type TextosDaConfirmacao = { titulo?: string; descricao?: string; ficar?: string; sair?: string };

type ContextoDaSobreposicao = {
  /** O corpo foi rolado o bastante para o cabeçalho encolher. */
  rolado: boolean;
  setRolado: (v: boolean) => void;
  /** Fecha respeitando a confirmação e o bloqueio (o X e a alça usam isto). */
  pedirParaFechar: () => void;
};

const Contexto = React.createContext<ContextoDaSobreposicao | null>(null);

/** Diz se o cabeçalho da sobreposição está encolhido (para peças próprias que queiram reagir a isso). */
export function useSobreposicaoCompacta() {
  return React.useContext(Contexto)?.rolado ?? false;
}

type SobreposicaoProps = Omit<React.ComponentProps<typeof DialogPrimitive.Root>, "modal"> & {
  /** Há dados preenchidos ou alterações não salvas: fechar pergunta antes. */
  confirmarAoFechar?: boolean;
  textosDaConfirmacao?: TextosDaConfirmacao;
  /** Um processo em andamento (envio, gravação): a janela não fecha até terminar. */
  bloquearFechamento?: boolean;
};

/** Raiz: controla abrir e fechar (controlada com open/onOpenChange ou sozinha com defaultOpen). */
function Sobreposicao({ open, defaultOpen, onOpenChange, confirmarAoFechar = false, textosDaConfirmacao, bloquearFechamento = false, children, ...props }: SobreposicaoProps) {
  const [interno, setInterno] = React.useState(defaultOpen ?? false);
  const aberto = open ?? interno;
  const [rolado, setRolado] = React.useState(false);
  const [confirmando, setConfirmando] = React.useState(false);

  const mudar = React.useCallback(
    (v: boolean) => {
      if (open === undefined) setInterno(v);
      onOpenChange?.(v);
      if (!v) setRolado(false);
    },
    [open, onOpenChange],
  );

  const pedirParaFechar = React.useCallback(() => {
    if (bloquearFechamento) return;
    if (confirmarAoFechar) setConfirmando(true);
    else mudar(false);
  }, [bloquearFechamento, confirmarAoFechar, mudar]);

  const ctx = React.useMemo(() => ({ rolado, setRolado, pedirParaFechar }), [rolado, pedirParaFechar]);
  const tx = {
    titulo: "Sair sem salvar?",
    descricao: "O que você preencheu nesta janela vai se perder.",
    ficar: "Continuar preenchendo",
    sair: "Sair sem salvar",
    ...textosDaConfirmacao,
  };

  return (
    <Contexto.Provider value={ctx}>
      <DialogPrimitive.Root
        data-slot="sobreposicao"
        open={aberto}
        onOpenChange={(v) => (v ? mudar(true) : pedirParaFechar())}
        {...props}
      >
        {children}
      </DialogPrimitive.Root>
      <AlertDialog open={confirmando} onOpenChange={setConfirmando}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{tx.titulo}</AlertDialogTitle>
            <AlertDialogDescription>{tx.descricao}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => { setConfirmando(false); mudar(false); }}>{tx.sair}</AlertDialogCancel>
            <AlertDialogAction onClick={() => setConfirmando(false)}>{tx.ficar}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Contexto.Provider>
  );
}

function SobreposicaoGatilho(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="sobreposicao-gatilho" {...props} />;
}

/** Botão ou link que fecha (respeita a confirmação e o bloqueio). */
function SobreposicaoFechar({ onClick, asChild, ...props }: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const ctx = React.useContext(Contexto);
  if (asChild && React.isValidElement(props.children)) {
    const filho = props.children as React.ReactElement<{ onClick?: React.MouseEventHandler }>;
    return React.cloneElement(filho, {
      onClick: (e: React.MouseEvent) => { filho.props.onClick?.(e); if (!e.defaultPrevented) ctx?.pedirParaFechar(); },
    });
  }
  return <button type="button" data-slot="sobreposicao-fechar" onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) ctx?.pedirParaFechar(); }} {...props} />;
}

/* ── Tamanho e posição de cada modelo ─────────────────────────────── */
const MODELOS: Record<ModeloDeSobreposicao, string> = {
  grande:
    "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(840px,calc(100vw-4rem))] max-h-[min(90dvh,920px)] rounded-2xl " +
    "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 data-[state=open]:slide-in-from-bottom-4",
  "extra-grande":
    "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(1200px,calc(100vw-4rem))] max-h-[calc(100dvh-4rem)] rounded-2xl " +
    "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 data-[state=open]:slide-in-from-bottom-4",
  "tela-cheia":
    "inset-0 h-dvh w-full rounded-none data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
  lateral: "inset-y-0 h-dvh",
  inferior:
    "inset-x-0 bottom-0 max-h-[92dvh] w-full rounded-t-2xl sm:left-1/2 sm:right-auto sm:w-[min(640px,calc(100vw-2rem))] sm:-translate-x-1/2 " +
    "data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
};

const LARGURAS_DO_LATERAL = {
  md: "w-full sm:w-[500px] md:w-[540px]",
  lg: "w-full sm:w-[560px] md:w-[640px]",
} as const;

const DURACAO: Record<ModeloDeSobreposicao, string> = {
  grande: "duration-[var(--duration-normal)]",
  "extra-grande": "duration-[var(--duration-normal)]",
  "tela-cheia": "duration-[var(--duration-slow)]",
  lateral: "duration-300",
  inferior: "duration-[var(--duration-slow)]",
};

/** true a partir de 1024 px (computador). */
function useComputador() {
  return React.useSyncExternalStore(
    (avisar) => {
      if (typeof window === "undefined" || !window.matchMedia) return () => {};
      const mq = window.matchMedia("(min-width: 1024px)");
      mq.addEventListener("change", avisar);
      return () => mq.removeEventListener("change", avisar);
    },
    () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(min-width: 1024px)").matches : true),
    () => true,
  );
}

type SobreposicaoConteudoProps = React.ComponentProps<typeof DialogPrimitive.Content> & {
  /** Modelo no computador (e em todas as telas, sem `modeloNoCelular`). Padrão: "grande". */
  modelo?: ModeloDeSobreposicao;
  /** Outro modelo abaixo de 1024 px (celular e tablet). */
  modeloNoCelular?: Exclude<ModeloDeSobreposicao, "grande" | "extra-grande">;
  /**
   * Altura fixa, para conteúdos que mudam de tamanho (etapas): a grande fica com 90% da tela (até 920 px) e a extra grande
   * com a tela toda menos 32 px em cima e embaixo. Sem ela, as duas acompanham o conteúdo até esse limite.
   */
  alturaFixa?: boolean;
  /** Lado do painel lateral. */
  lado?: "direita" | "esquerda";
  /** Largura do painel lateral a partir do tablet: md (500/540 px) ou lg (560/640 px). */
  larguraDoLateral?: keyof typeof LARGURAS_DO_LATERAL;
  /** Texto do botão fechar para leitores de tela. */
  rotuloFechar?: string;
};

/** A caixa: fundo escurecido + a caixa do modelo, com as zonas (cabeçalho, corpo, ações, rodapé) em `children`. */
function SobreposicaoConteudo({
  modelo = "grande",
  modeloNoCelular,
  alturaFixa = false,
  lado = "direita",
  larguraDoLateral = "md",
  rotuloFechar = "Fechar",
  className,
  children,
  ...props
}: SobreposicaoConteudoProps) {
  const ctx = React.useContext(Contexto);
  const computador = useComputador();
  const efetivo: ModeloDeSobreposicao = !computador && modeloNoCelular ? modeloNoCelular : modelo;
  const lateral = efetivo === "lateral";
  const inferior = efetivo === "inferior";
  const caixaRef = React.useRef<HTMLDivElement>(null);

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        data-slot="sobreposicao-fundo"
        className="fixed inset-0 z-50 bg-sobreposicao data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-300 motion-reduce:animate-none"
      />
      <DialogPrimitive.Content
        ref={caixaRef}
        data-slot="sobreposicao-conteudo"
        data-modelo={efetivo}
        className={cn(
          "fixed z-50 flex max-w-full flex-col overflow-hidden bg-card text-card-foreground shadow-[var(--shadow-xl)] outline-none",
          "data-[state=open]:animate-in data-[state=closed]:animate-out ease-[var(--ease-out)] motion-reduce:animate-none",
          MODELOS[efetivo],
          DURACAO[efetivo],
          efetivo === "grande" && alturaFixa && "h-[min(90dvh,920px)]",
          efetivo === "extra-grande" && alturaFixa && "h-[calc(100dvh-4rem)]",
          lateral && LARGURAS_DO_LATERAL[larguraDoLateral],
          lateral &&
            (lado === "direita"
              ? "right-0 sm:rounded-l-xl data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right"
              : "left-0 sm:rounded-r-xl data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left"),
          className,
        )}
        {...props}
      >
        {inferior && <AlcaDaFolha caixaRef={caixaRef} />}
        {children}
        <button
          type="button"
          aria-label={rotuloFechar}
          onClick={() => ctx?.pedirParaFechar()}
          className={cn(
            "absolute right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors duration-[var(--duration-fast)] hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:right-4",
            inferior ? "top-5 sm:top-6" : "top-3 sm:top-4",
          )}
        >
          <XIcon className="h-5 w-5" aria-hidden />
        </button>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

/**
 * Alça da folha inferior: arrastar para baixo fecha (mais de 120 px ou um puxão rápido); soltar antes volta ao lugar.
 * Para quem não arrasta, o X e o Esc continuam fechando; a alça em si é só visual para leitores de tela.
 */
function AlcaDaFolha({ caixaRef }: { caixaRef: React.RefObject<HTMLDivElement | null> }) {
  const ctx = React.useContext(Contexto);
  const inicio = React.useRef<{ y: number; t: number } | null>(null);
  const mover = (dy: number, animar: boolean) => {
    const caixa = caixaRef.current;
    if (!caixa) return;
    caixa.style.transition = animar ? "transform var(--duration-normal) var(--ease-out)" : "none";
    caixa.style.transform = dy > 0 ? `translateY(${dy}px)` : "";
  };
  return (
    <div
      aria-hidden
      data-slot="sobreposicao-alca"
      className="flex shrink-0 cursor-grab touch-none justify-center pt-2 pb-1 active:cursor-grabbing"
      onPointerDown={(e) => {
        inicio.current = { y: e.clientY, t: performance.now() };
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!inicio.current) return;
        mover(Math.max(0, e.clientY - inicio.current.y), false);
      }}
      onPointerUp={(e) => {
        if (!inicio.current) return;
        const dy = e.clientY - inicio.current.y;
        const veloz = dy / Math.max(1, performance.now() - inicio.current.t) > 0.6;
        inicio.current = null;
        mover(0, true);
        if (dy > 120 || (veloz && dy > 24)) ctx?.pedirParaFechar();
      }}
      onPointerCancel={() => { inicio.current = null; mover(0, true); }}
    >
      <span className="h-1 w-10 rounded-full bg-border-strong" />
    </div>
  );
}

type SobreposicaoCabecalhoProps = {
  /** Etiqueta acima do título (EtiquetaComMarcador: P no celular, M a partir de 640 px). */
  etiqueta?: React.ReactNode;
  titulo: React.ReactNode;
  descricao?: React.ReactNode;
  /** Encolhe ao rolar o corpo: fica só o conteúdo extra (children). Use quando há conteúdo extra. */
  compactarAoRolar?: boolean;
  /**
   * Conteúdo extra embaixo do título, que continua visível quando o cabeçalho encolhe (por exemplo, o progresso). Ocupa a
   * largura toda, até a mesma margem do corpo; quando o cabeçalho encolhe, a primeira linha dele fica ao lado do X.
   */
  children?: React.ReactNode;
  className?: string;
  "data-slot"?: string;
};

/**
 * Cabeçalho fixo, numa faixa clara que se dissolve em degradê sobre o corpo (o conteúdo rola por baixo do degradê).
 * Título 20 px no celular e 32 px a partir de 640 px; etiqueta P no celular e M a partir de 640 px.
 */
function SobreposicaoCabecalho({ etiqueta, titulo, descricao, compactarAoRolar = false, children, className, "data-slot": slot }: SobreposicaoCabecalhoProps) {
  const ctx = React.useContext(Contexto);
  const compacto = compactarAoRolar && !!ctx?.rolado;
  return (
    <div
      data-slot={slot ?? "sobreposicao-cabecalho"}
      data-compacto={compacto ? "" : undefined}
      data-compactavel={compactarAoRolar ? "" : undefined}
      className={cn("ds-painel-lateral__topo ds-painel-lateral__topo--sobre group/sobreposicao relative z-10 shrink-0 px-4 pt-4 pr-14 sm:px-8 sm:pt-5 sm:pr-16", className)}
    >
      <Recolhivel compacto={compacto}>
        {etiqueta && (
          <div className="mb-2">
            <EtiquetaComMarcador tamanho="auto-p">{etiqueta}</EtiquetaComMarcador>
          </div>
        )}
        <DialogPrimitive.Title className="text-h4 font-extrabold leading-tight tracking-[-0.025em] text-foreground sm:text-h2">
          {semViuvasNos(titulo)}
        </DialogPrimitive.Title>
        {descricao ? (
          <DialogPrimitive.Description className="mt-1 text-label leading-snug text-muted-foreground sm:text-body-sm">
            {semViuvasNos(descricao)}
          </DialogPrimitive.Description>
        ) : (
          <DialogPrimitive.Description className="sr-only">{titulo}</DialogPrimitive.Description>
        )}
      </Recolhivel>
      {children && (
        <div
          data-slot="sobreposicao-cabecalho-extra"
          className={cn("-mr-10 transition-[margin] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none sm:-mr-8", compacto ? "mt-0" : "mt-4")}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/** Some (encolhendo) quando o cabeçalho encolhe. Interno; para peças do conteúdo extra, use SobreposicaoRecolhivel. */
function Recolhivel({ compacto, children, className }: { compacto: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div
      aria-hidden={compacto || undefined}
      data-recolhivel=""
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none",
        compacto ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
        className,
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

/** Parte do conteúdo extra do cabeçalho que some quando ele encolhe (por exemplo, "Etapa 2 de 9" ou um aviso). */
function SobreposicaoRecolhivel({ children, className }: { children: React.ReactNode; className?: string }) {
  const compacto = useSobreposicaoCompacta();
  return <Recolhivel compacto={compacto} className={className}>{children}</Recolhivel>;
}

/**
 * Corpo: a única área que rola. Informa a rolagem ao cabeçalho (encolhe depois de 24 px rolados e volta perto do topo,
 * com folga entre os dois para não ficar piscando). Com pouco conteúdo para rolar, o cabeçalho não encolhe.
 */
const SobreposicaoCorpo = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(function SobreposicaoCorpo({ className, onScroll, ...props }, ref) {
  const ctx = React.useContext(Contexto);
  return (
    <div
      ref={ref}
      data-slot="sobreposicao-corpo"
      className={cn("ds-painel-lateral__corpo flex-1 overflow-y-auto overscroll-contain px-4 sm:px-8", className)}
      onScroll={(e) => {
        onScroll?.(e);
        if (!ctx) return;
        const el = e.currentTarget;
        const y = el.scrollTop;
        if (!ctx.rolado && y > 24) {
          // Só encolhe se, depois de encolher, ainda sobrar conteúdo para rolar; senão o corpo cresceria, a rolagem
          // voltaria ao topo e o cabeçalho abriria de novo (piscando).
          const cabecalho = el.parentElement?.querySelector("[data-compactavel]");
          const ganho = cabecalho
            ? [...cabecalho.querySelectorAll<HTMLElement>("[data-recolhivel]")].reduce((t, r) => t + r.offsetHeight, 0) + 24
            : 0;
          if (el.scrollHeight - el.clientHeight - ganho > 24) ctx.setRolado(true);
        } else if (ctx.rolado && y < 4) ctx.setRolado(false);
      }}
      {...props}
    />
  );
});

/** Ações fixas na base: a principal à direita, a secundária antes dela; o conteúdo rola por baixo do degradê. */
function SobreposicaoAcoes({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sobreposicao-acoes" className={cn("ds-painel-lateral__acoes flex shrink-0 flex-wrap items-center justify-end gap-3 px-4 sm:px-8", className)} {...props} />;
}

/** Nota discreta embaixo das ações (cadeado + "Ambiente seguro."), centralizada. */
function SobreposicaoRodape({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sobreposicao-rodape" className={cn("ds-painel-lateral__rodape shrink-0 px-4 sm:px-8", className)} {...props} />;
}

export {
  Sobreposicao,
  SobreposicaoGatilho,
  SobreposicaoFechar,
  SobreposicaoConteudo,
  SobreposicaoCabecalho,
  SobreposicaoRecolhivel,
  SobreposicaoCorpo,
  SobreposicaoAcoes,
  SobreposicaoRodape,
};
export type { SobreposicaoProps, SobreposicaoConteudoProps, SobreposicaoCabecalhoProps, TextosDaConfirmacao };
