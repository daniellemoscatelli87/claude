"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ChevronDown, CircleAlert, CircleCheck, Info, CircleX, X } from "lucide-react";

import { cn } from "./utils";

/**
 * Alerta (padrão de todos os alertas)
 *
 * Um tamanho só, compacto no computador e no celular, para o alerta nunca ocupar espaço demais na tela.
 *  - Fundo e borda na cor do cenário (informação, sucesso, aviso, erro ou neutro): fundo do card com a cor do estado a 7%
 *    (9% no aviso) e borda a 22%. Respiro de 12 × 16 px e cantos de 16 px.
 *  - Ícone sempre presente, à esquerda: base de 40 px (cantos --radius-md) na cor do estado a 18% (30% no aviso: o
 *    âmbar claro some no fundo amarelo com menos que isso) e ícone de 20 px na cor de ícone do estado. Sem ícone filho, o alerta põe o ícone do estado. No celular, o ícone
 *    pode sair para o alerta ficar menor (`ocultarIconeNoCelular`).
 *  - Título em 14 px, negrito, na cor de texto do estado; descrição em 14 px, peso regular, em cinza (--muted-foreground).
 *    Linhas de 20 px e 4 px entre o título e a descrição. Descrição maior: o título fica alinhado com o topo do ícone.
 *    Só o título: o título fica centralizado na altura do ícone e termina com ponto, porque é a mensagem inteira.
 *    Texto de apoio sem título (uma dica, uma observação) não é alerta: use a Nota (ui/nota).
 *  - O texto ocupa toda a largura que sobra no card, ao lado do ícone, e cada linha vai até o fim antes de quebrar:
 *    nada de linha de cima curta com espaço sobrando à direita.
 *  - O alerta tem sempre a altura do próprio conteúdo, com o mesmo respiro em cima e embaixo: numa grade, ele não
 *    estica para ficar da altura do vizinho.
 *  - Fechar ("x") opcional (`onFechar`): botão de 32 px na cor de texto do estado, com o nome `rotuloFechar`. Use o "x"
 *    só quando fechar não esconde nada que a pessoa ainda precisa resolver. Nunca junto com a seta do acordeão.
 *  - Acordeão: no celular, uma descrição com mais de duas linhas fica recolhida e abre pelo título (com a seta à
 *    direita do título). Aberto, o título sobe para o topo do ícone e a descrição vem logo embaixo. A seta tem uma
 *    coluna só dela, à direita: a descrição nunca passa por baixo da seta. Alerta com seta não se fecha: enquanto é
 *    acordeão, o "x" não aparece. `recolhivel` força o acordeão em qualquer tela (true) ou desliga (false). Alerta com
 *    ação nunca vira acordeão.
 *  - Ações (botão e link): use o AlertaComAcao, com o mesmo desenho.
 * role: "alert" para aviso, erro e destructive; "status" para os demais (dá para trocar pela prop role).
 * `tamanho` continua aceito ("padrao" e "compacto" têm hoje o mesmo desenho).
 */
const alertVariants = cva(
  [
    "[--alerta-tinta:color-mix(in_oklab,var(--alerta-cor)_var(--alerta-fundo),transparent)]",
    "relative grid h-fit w-full self-start grid-cols-[minmax(0,1fr)] items-start gap-x-3 text-wrap rounded-lg border border-[color:color-mix(in_oklab,var(--alerta-cor)_22%,transparent)] bg-card bg-[image:linear-gradient(var(--alerta-tinta),var(--alerta-tinta))] px-4 py-3 text-left text-body-sm leading-5 text-foreground",
    "has-[>[data-slot=alert-icone]]:grid-cols-[2.5rem_minmax(0,1fr)]",
  ],
  {
    variants: {
      variant: {
        // Neutro: borda e fundo do card, base cinza com ícone cinza (padrão da base do ícone neutra)
        default: "border-border bg-none text-card-foreground [--alerta-base-cor:var(--muted)] [--alerta-icone:var(--muted-foreground)]",
        destructive: "[--alerta-cor:var(--error)] [--alerta-icone:var(--error-text)] [--alerta-texto-principal:var(--error-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
        success: "[--alerta-cor:var(--success)] [--alerta-icone:var(--success)] [--alerta-texto-principal:var(--success-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
        info: "[--alerta-cor:var(--info)] [--alerta-icone:var(--info)] [--alerta-texto-principal:var(--info-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
        warning: "[--alerta-cor:var(--warning)] [--alerta-icone:var(--warning-text)] [--alerta-texto-principal:var(--warning-text)] [--alerta-fundo:9%] [--alerta-base:30%]",
        error: "[--alerta-cor:var(--error)] [--alerta-icone:var(--error-text)] [--alerta-texto-principal:var(--error-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
      },
      tamanho: { padrao: "", compacto: "" },
    },
    defaultVariants: { variant: "default", tamanho: "padrao" },
  },
);

/**
 * tom: o mesmo alerta em português e com o ícone do estado já colocado, para a mesma mensagem ter sempre
 * o mesmo sinal (semiótica). "neutro" Info cinza · "info" Info · "sucesso" CircleCheck · "aviso" CircleAlert ("!" no círculo) ·
 * "erro" CircleX ("X" no círculo; mapa único dos dois DS). Um svg filho vale no lugar do ícone padrão; `icone` troca o
 * ícone. Com `tom`, `variant` é ignorado.
 *   <Alert tom="erro"><AlertTitle>Sem conexão com o servidor</AlertTitle><AlertDescription>Confira sua internet e tente novamente.</AlertDescription></Alert>
 */
type TomDoAlerta = "neutro" | "info" | "sucesso" | "aviso" | "erro";
type Variante = NonNullable<VariantProps<typeof alertVariants>["variant"]>;
const VARIANTE_DO_TOM: Record<TomDoAlerta, Variante> = { neutro: "default", info: "info", sucesso: "success", aviso: "warning", erro: "error" };
const ICONE_DA_VARIANTE: Record<Variante, React.ElementType> = { default: Info, info: Info, success: CircleCheck, warning: CircleAlert, error: CircleX, destructive: CircleX };

/* Base do ícone: a cor do estado misturada com o card em sRGB (como a tinta do fundo); em oklab, o rosa do DS FindLook
   puxava para o vermelho e parecia de outra paleta. */
const BASE_DO_ICONE =
  "flex size-10 shrink-0 items-center justify-center rounded-md bg-[color:var(--alerta-base-cor,color-mix(in_srgb,var(--alerta-cor)_var(--alerta-base),var(--card)))] text-[color:var(--alerta-icone)] [&>svg]:size-5 [&>svg]:shrink-0";

const useLayoutIsomorfico = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * Acordeão da descrição (Alert e AlertaComAcao): no celular (abaixo de 640 px), uma descrição com mais de duas linhas
 * fica recolhida e abre pelo título. `recolhivel` true força o acordeão em qualquer tela; false desliga.
 */
function useDescricaoRecolhivel(recolhivel: boolean | undefined, podeRecolher: boolean) {
  const refMedida = React.useRef<HTMLDivElement>(null);
  const idDescricao = React.useId();
  const [longa, setLonga] = React.useState(false);
  const [aberto, setAberto] = React.useState(false);
  useLayoutIsomorfico(() => {
    if (recolhivel !== undefined || !podeRecolher) return;
    const el = refMedida.current;
    if (!el || typeof window.matchMedia !== "function") return;
    const celular = window.matchMedia("(max-width: 639.98px)");
    /* Decide pela largura do alerta: quando o acordeão liga, o "x" sai e o texto ganha largura; sem esta trava, o
       texto caberia em duas linhas, o acordeão desligaria e o alerta ficaria indo e voltando. */
    let largura = -1;
    const medir = () => {
      const alerta = el.closest("[data-slot=alert], [data-slot=alerta-com-acao]");
      const atual = Math.round(alerta?.getBoundingClientRect().width ?? 0);
      if (atual === largura) return;
      largura = atual;
      setLonga(celular.matches && el.scrollHeight > 44);
    };
    const mudouDeTela = () => { largura = -1; medir(); };
    medir();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(medir) : null;
    ro?.observe(el);
    celular.addEventListener("change", mudouDeTela);
    return () => {
      ro?.disconnect();
      celular.removeEventListener("change", mudouDeTela);
    };
  }, [recolhivel, podeRecolher]);
  const ativo = podeRecolher && (recolhivel === true || (recolhivel === undefined && longa));
  return { refMedida, idDescricao, ativo, aberto, alternar: () => setAberto((a) => !a) };
}

type EstadoDoAcordeao = ReturnType<typeof useDescricaoRecolhivel>;
const ContextoDoAlerta = React.createContext<EstadoDoAcordeao | null>(null);

/** Título do acordeão: botão com a seta, na cor do título. Fechado, ocupa a altura do ícone; aberto, fica na altura da
 *  linha, colado no topo do ícone. O alvo de toque passa de 44 px por uma margem invisível (data-alvo-compacto), para a
 *  regra de toque não empurrar o texto para o meio do ícone. */
function TituloRecolhivel({ estado, children, className }: { estado: EstadoDoAcordeao; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      data-alvo-compacto=""
      aria-expanded={estado.aberto}
      aria-controls={estado.idDescricao}
      onClick={estado.alternar}
      className={cn(
        "relative flex w-full items-center justify-between gap-2 rounded-sm text-left font-bold text-[color:inherit] outline-none before:absolute before:-inset-y-3 before:inset-x-0 before:content-[''] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        !estado.aberto && "min-h-10",
        className,
      )}
    >
      <span className="min-w-0">{children}</span>
      <ChevronDown
        aria-hidden
        className={cn("size-4 shrink-0 transition-transform duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none", estado.aberto && "rotate-180")}
      />
    </button>
  );
}

/** Descrição que recolhe: altura e opacidade com os tokens de movimento (sem movimento com "menos movimento"). */
function CorpoRecolhivel({ estado, children, className, ...props }: { estado: EstadoDoAcordeao | null } & React.ComponentProps<"div">) {
  const recolhido = !!estado?.ativo && !estado.aberto;
  return (
    <div
      id={estado?.idDescricao}
      data-recolhido={recolhido ? "" : undefined}
      className={cn(
        "grid min-w-0 transition-[grid-template-rows,opacity,visibility,margin] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none",
        recolhido ? "invisible mt-0 grid-rows-[0fr] opacity-0" : "mt-1 grid-rows-[1fr] opacity-100",
        // A coluna da seta (16 px + 8 px de folga) fica livre também embaixo do título.
        estado?.ativo && "pr-6",
        className,
      )}
      {...props}
    >
      <div ref={estado?.refMedida} className="min-h-0 min-w-0 overflow-hidden">
        {children}
      </div>
    </div>
  );
}

/** Botão Fechar dos alertas: 32 px (44 px no toque, com o centro no mesmo lugar), "x" na cor de texto do estado. */
function BotaoFecharDoAlerta({ onClick, rotulo, className }: { onClick: () => void; rotulo: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      onClick={onClick}
      data-slot="alerta-fechar"
      className={cn(
        "absolute right-2 flex size-8 items-center toque:right-0.5 justify-center rounded-sm text-[color:var(--alerta-texto-principal,var(--alerta-texto,var(--muted-foreground)))] transition-colors duration-[var(--duration-fast)] hover:bg-[color:color-mix(in_oklab,var(--alerta-cor,var(--foreground))_12%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none [&>svg]:size-4",
        className,
      )}
    >
      <X aria-hidden />
    </button>
  );
}

function ehIcone(c: React.ReactNode) {
  return React.isValidElement(c) && c.type !== AlertTitle && c.type !== AlertDescription && (typeof c.type !== "string" || c.type === "svg");
}

function Alert({
  className,
  variant: variantProp,
  tamanho,
  icone,
  tom,
  onFechar,
  rotuloFechar = "Fechar",
  ocultarIconeNoCelular = false,
  recolhivel,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> & {
    tom?: TomDoAlerta;
    icone?: React.ReactNode | false;
    onFechar?: () => void;
    rotuloFechar?: string;
    /** No celular (abaixo de 640 px), tira o ícone para o alerta ficar menor. */
    ocultarIconeNoCelular?: boolean;
    /** Acordeão: true em qualquer tela, false nunca; sem a prop, só no celular com descrição de mais de duas linhas. */
    recolhivel?: boolean;
  }) {
  const variant: Variante = (tom ? VARIANTE_DO_TOM[tom] : variantProp) ?? "default";
  const urgente = variant === "warning" || variant === "error" || variant === "destructive";
  const filhos = React.Children.toArray(children);
  const iconeFilho = filhos.find(ehIcone);
  const texto = filhos.filter((c) => !ehIcone(c));
  const temTitulo = texto.some((c) => React.isValidElement(c) && c.type === AlertTitle);
  const temDescricao = texto.some((c) => React.isValidElement(c) && c.type === AlertDescription);
  const IconePadrao = ICONE_DA_VARIANTE[variant];
  const iconeFinal = icone === false ? null : (icone ?? iconeFilho ?? <IconePadrao aria-hidden />);
  const estado = useDescricaoRecolhivel(props["aria-hidden"] ? false : recolhivel, temTitulo && temDescricao);
  return (
    <ContextoDoAlerta.Provider value={estado}>
      <div
        data-slot="alert"
        data-variant={variant}
        data-tom={tom}
        role={urgente ? "alert" : "status"}
        className={cn(alertVariants({ variant, tamanho }), onFechar && !estado.ativo && "pr-12", ocultarIconeNoCelular && "max-sm:has-[>[data-slot=alert-icone]]:grid-cols-[minmax(0,1fr)]", className)}
        {...props}
      >
        {iconeFinal && (
          <span aria-hidden data-slot="alert-icone" className={cn(BASE_DO_ICONE, ocultarIconeNoCelular && "max-sm:hidden")}>
            {iconeFinal}
          </span>
        )}
        <div
          data-slot="alert-conteudo"
          className={cn("flex min-w-0 flex-col justify-center", iconeFinal && "min-h-10", iconeFinal && ocultarIconeNoCelular && "max-sm:min-h-0")}
        >
          {texto}
        </div>
        {/* Alerta com seta (acordeão) não se fecha: o "x" só aparece fora do acordeão. */}
        {onFechar && !estado.ativo && (
          <BotaoFecharDoAlerta
            onClick={onFechar}
            rotulo={rotuloFechar}
            className={cn(iconeFinal ? "top-4 toque:top-2.5" : "top-1.5 toque:top-0", iconeFinal && ocultarIconeNoCelular && "max-sm:!top-0")}
          />
        )}
      </div>
    </ContextoDoAlerta.Provider>
  );
}

function AlertTitle({ className, children, ...props }: React.ComponentProps<"div">) {
  const estado = React.useContext(ContextoDoAlerta);
  return (
    <div
      data-slot="alert-title"
      className={cn("min-w-0 font-bold text-[color:var(--alerta-texto-principal,var(--foreground))]", className)}
      {...props}
    >
      {estado?.ativo ? <TituloRecolhivel estado={estado}>{children}</TituloRecolhivel> : children}
    </div>
  );
}

function AlertDescription({ className, children, ...props }: React.ComponentProps<"div">) {
  const estado = React.useContext(ContextoDoAlerta);
  return (
    <CorpoRecolhivel data-slot="alert-description" estado={estado} {...props}>
      <div
        className={cn(
          "grid gap-1 text-muted-foreground [&_p]:leading-5 [&_strong]:font-bold [&_strong]:text-current",
          className,
        )}
      >
        {children}
      </div>
    </CorpoRecolhivel>
  );
}

export { Alert, AlertTitle, AlertDescription, BotaoFecharDoAlerta, TituloRecolhivel, CorpoRecolhivel, useDescricaoRecolhivel, BASE_DO_ICONE as baseDoIconeDoAlerta };
export type { TomDoAlerta };
