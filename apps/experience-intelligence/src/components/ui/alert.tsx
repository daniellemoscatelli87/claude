"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ChevronDown, CircleAlert, CircleCheck, Info, CircleX, X } from "lucide-react";

import { cn, semViuvasNos } from "./utils";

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
 *  - Acordeão: só quando ligado (`recolhivel`), para um erro que precisa de muita explicação. A maioria dos alertas
 *    fica aberta, sem acordeão. Fechado, mostra o título e, embaixo, o "Saiba mais" (link na cor de texto do estado,
 *    com a seta) que convida a abrir; aberto, a descrição vem logo abaixo do título e o link vira "Ver menos", no fim.
 *    Alerta com acordeão não se fecha: o "x" não aparece. Alerta com ação nunca vira acordeão.
 *  - Ações (botão e link): use o AlertaComAcao, com o mesmo desenho. Link dentro de qualquer alerta é sempre o
 *    LinkDoAlerta, na cor de texto do estado (alerta azul, link azul), nunca o link da cor da marca.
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

/** Textos do link que abre e fecha o acordeão. */
type RotulosDoAcordeao = { abrir: string; fechar: string };
const ROTULOS_DO_ACORDEAO: RotulosDoAcordeao = { abrir: "Saiba mais", fechar: "Ver menos" };

/**
 * Acordeão da descrição (Alert e AlertaComAcao): só com `recolhivel` true. Fechado, aparece o título e o "Saiba mais";
 * aberto, a descrição e o "Ver menos".
 */
function useDescricaoRecolhivel(recolhivel: boolean | undefined, podeRecolher: boolean, rotulos: RotulosDoAcordeao = ROTULOS_DO_ACORDEAO) {
  const refMedida = React.useRef<HTMLDivElement>(null);
  const idDescricao = React.useId();
  const [aberto, setAberto] = React.useState(false);
  const ativo = podeRecolher && recolhivel === true;
  return { refMedida, idDescricao, ativo, aberto, rotulos, alternar: () => setAberto((a) => !a) };
}

type EstadoDoAcordeao = ReturnType<typeof useDescricaoRecolhivel>;
const ContextoDoAlerta = React.createContext<EstadoDoAcordeao | null>(null);

/** Link do acordeão: "Saiba mais" com a seta para baixo (fechado) e "Ver menos" com a seta para cima (aberto), no
 *  mesmo desenho do LinkDoAlerta: sublinhado, na cor de texto do estado, 32 px de altura e área de toque de 44 px por
 *  fora, sem aparecer. Diz aos leitores de tela se a descrição está aberta. */
function LinkDoAcordeao({ estado, className }: { estado: EstadoDoAcordeao; className?: string }) {
  return (
    <button
      type="button"
      data-slot="alerta-saiba-mais"
      data-alvo-compacto=""
      aria-expanded={estado.aberto}
      aria-controls={estado.idDescricao}
      onClick={estado.alternar}
      className={cn(
        "relative mt-1 inline-flex min-h-8 w-fit max-w-full items-center gap-1 self-start rounded-full bg-transparent text-left text-body-sm font-semibold leading-snug text-[color:var(--alerta-texto,var(--alerta-texto-principal,var(--foreground)))] underline decoration-[color:color-mix(in_oklab,currentColor_35%,transparent)] underline-offset-4 outline-none hover:decoration-current focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "transition-[color,text-decoration-color] duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none",
        "toque:after:absolute toque:after:top-1/2 toque:after:left-1/2 toque:after:h-11 toque:after:w-full toque:after:min-w-11 toque:after:-translate-x-1/2 toque:after:-translate-y-1/2 toque:after:content-['']",
        className,
      )}
    >
      {estado.aberto ? estado.rotulos.fechar : estado.rotulos.abrir}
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
  rotulosDoAcordeao,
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
    /** Acordeão (só para um erro que precisa de muita explicação): true liga; sem a prop, o alerta fica aberto. */
    recolhivel?: boolean;
    /** Textos do link do acordeão (padrão "Saiba mais" e "Ver menos"). */
    rotulosDoAcordeao?: RotulosDoAcordeao;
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
  const estado = useDescricaoRecolhivel(props["aria-hidden"] ? false : recolhivel, temTitulo && temDescricao, rotulosDoAcordeao);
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
  return (
    <div
      data-slot="alert-title"
      className={cn("min-w-0 font-bold text-[color:var(--alerta-texto-principal,var(--foreground))]", className)}
      {...props}
    >
      {semViuvasNos(children)}
    </div>
  );
}

function AlertDescription({ className, children, ...props }: React.ComponentProps<"div">) {
  const estado = React.useContext(ContextoDoAlerta);
  return (
    <>
      <CorpoRecolhivel data-slot="alert-description" estado={estado} {...props}>
        <div
          className={cn(
            "grid gap-1 text-muted-foreground [&_p]:leading-5 [&_strong]:font-bold [&_strong]:text-current [&_ol]:m-0 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:m-0 [&_ul]:list-disc [&_ul]:pl-5 [&_li+li]:mt-1 [&_li::marker]:font-bold [&_li::marker]:text-current",
            className,
          )}
        >
          {semViuvasNos(children)}
        </div>
      </CorpoRecolhivel>
      {estado?.ativo && <LinkDoAcordeao estado={estado} />}
    </>
  );
}

export { Alert, AlertTitle, AlertDescription, BotaoFecharDoAlerta, LinkDoAcordeao, CorpoRecolhivel, useDescricaoRecolhivel, BASE_DO_ICONE as baseDoIconeDoAlerta };
export type { TomDoAlerta, RotulosDoAcordeao };
