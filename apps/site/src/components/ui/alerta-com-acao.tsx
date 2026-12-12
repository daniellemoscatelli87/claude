"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { AlertCircle, Check, CheckCircle2, Clock, EllipsisVertical, Info, XCircle } from "lucide-react";

import { cn, semViuvasNos } from "./utils";
import { BotaoFecharDoAlerta, CorpoRecolhivel, LinkDoAcordeao, baseDoIconeDoAlerta, useDescricaoRecolhivel, type RotulosDoAcordeao } from "./alert";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu";
import { Dica } from "./tooltip";

/**
 * Alerta com ação
 *
 * O mesmo desenho do Alert (ui/alert), com ações embaixo do texto: uma ação principal cheia no tom (BotaoDoAlerta) e,
 * se precisar, uma secundária em forma de link (LinkDoAlerta), na cor de texto do tom.
 * Regras:
 *  - compacto no computador e no celular: respiro de 12 × 16 px, ícone com base de 40 px à esquerda, título em 14 px
 *    negrito na cor de texto do tom e descrição em 14 px, peso regular, em cinza (--muted-foreground), 4 px abaixo
 *    do título; descrição maior: o título fica alinhado com o topo do ícone;
 *  - a descrição pode ter tópicos (<ul>) ou etapas (<ol>), com marcadores em cinza e 4 px entre os itens;
 *  - o alerta tem a altura do próprio conteúdo: numa grade, não estica para ficar da altura do vizinho;
 *  - o texto ocupa toda a largura que sobra ao lado do ícone, e cada linha vai até o fim antes de quebrar; as ações
 *    ficam na coluna do texto, alinhadas com o título (nunca com o ícone), em computador e celular; no celular, o
 *    ícone pode sair (`ocultarIconeNoCelular`);
 *  - as ações ficam sempre embaixo do texto, nunca ao lado; uma só ação principal, cheia no tom (32 px de altura em
 *    todas as telas; no toque, a área de toque cresce para 44 px por fora, sem aparecer, e o desenho não muda): o fundo é o mesmo da base do ícone; o link fica na cor de
 *    texto do tom (alerta azul, link azul; alerta vermelho, link vermelho); rótulos de no máximo 2 palavras, numa linha só (o rótulo do botão nunca quebra);
 *    ordem fixa: o link (secundária) sempre à esquerda e o botão cheio (principal) sempre à direita;
 *  - uma ação nunca fica embaixo da outra, nem no celular: quando a principal e a secundária não cabem lado a lado,
 *    a secundária vai para um botão redondo de 3 pontinhos verticais ("Mais ações"), de 32 px, com o mesmo fundo do
 *    botão principal, no lugar dela, à esquerda da principal, que abre o menu do DS (DropdownMenu); volta para a linha quando há espaço de novo;
 *  - Fechar ("x") opcional, na cor de texto do tom;
 *  - só um link, sem botão principal: vale quando a única ação é secundária (por exemplo, "Começar do zero"); o link
 *    fica embaixo do texto, alinhado com o título, na cor de texto do tom;
 *  - acordeão: só sem ações e só quando ligado (`recolhivel`), para um erro que precisa de muita explicação; fechado,
 *    mostra o título e o "Saiba mais"; alerta com acordeão não se fecha (o "x" não aparece);
 *  - uma lista de requisitos (o que já foi cumprido e o que falta) é um status, não um alerta: mostre-a fora do alerta;
 *  - role="alert" para aviso e erro; role="status" para info e sucesso.
 * Tudo vem dos tokens: cor do estado (--info, --success, --warning, --error), cor de texto do estado
 * (--info-text, --success-text, --warning-text, --error-text), --card, --muted-foreground, --ring, --disabled e os
 * tokens de movimento. O arquivo é o mesmo nos dois design systems; só os tokens mudam.
 */

type TomDoAlerta = "info" | "sucesso" | "aviso" | "erro";

/* Cada tom define as variáveis que o alerta e os botões usam:
   --alerta-cor (borda e fundo), --alerta-texto (texto do alerta e do botão), --alerta-icone (ícone),
   --alerta-fundo (tinta do fundo sobre o card) e --alerta-base (tinta da base do ícone e do fundo do botão). */
const variaveisDoTom = cva("", {
  variants: {
    tom: {
      info: "[--alerta-cor:var(--info)] [--alerta-texto:var(--info-text)] [--alerta-icone:var(--info)] [--alerta-fundo:7%] [--alerta-base:18%]",
      sucesso: "[--alerta-cor:var(--success)] [--alerta-texto:var(--success-text)] [--alerta-icone:var(--success)] [--alerta-fundo:7%] [--alerta-base:18%]",
      aviso: "[--alerta-cor:var(--warning)] [--alerta-texto:var(--warning-text)] [--alerta-icone:var(--warning-text)] [--alerta-fundo:9%] [--alerta-base:30%]",
      erro: "[--alerta-cor:var(--error)] [--alerta-texto:var(--error-text)] [--alerta-icone:var(--error-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
    },
  },
  defaultVariants: { tom: "info" },
});

const ICONE_DO_TOM: Record<TomDoAlerta, React.ElementType> = {
  info: Info,
  sucesso: CheckCircle2,
  aviso: AlertCircle,
  erro: XCircle,
};

const transicao =
  "transition-[background-color,color,border-color,text-decoration-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none";
const foco =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
/** Toque (celular ou tela de dedo): a área de toque cresce para 44 × 44 px por fora do desenho, sem aparecer; o botão
 *  continua com 32 px. Com data-alvo-compacto, a regra global de 44 px não aumenta o desenho. */
const areaDeToque =
  "toque:after:absolute toque:after:top-1/2 toque:after:left-1/2 toque:after:h-11 toque:after:w-full toque:after:min-w-11 toque:after:-translate-x-1/2 toque:after:-translate-y-1/2 toque:after:content-['']";

const ContextoDoAlerta = React.createContext<TomDoAlerta | null>(null);

type AlertaComAcaoProps = Omit<React.ComponentProps<"div">, "title"> & {
  tom?: TomDoAlerta;
  titulo: React.ReactNode;
  /** Troca o ícone padrão do tom (ícone lucide de 20 px). */
  icone?: React.ReactNode;
  /** Ações embaixo do texto: um BotaoDoAlerta e, se precisar, um LinkDoAlerta. */
  acoes?: React.ReactNode;
  /** Mostra o botão Fechar no canto (32 px). */
  onFechar?: () => void;
  rotuloFechar?: string;
  /** Mantido por compatibilidade: o alerta tem um tamanho só (compacto). */
  destaque?: boolean;
  /** No celular (abaixo de 640 px), tira o ícone para o alerta ficar menor. */
  ocultarIconeNoCelular?: boolean;
  /** Acordeão (só sem ações, para um erro que precisa de muita explicação): true liga; sem a prop, fica aberto. */
  recolhivel?: boolean;
  /** Textos do link do acordeão (padrão "Saiba mais" e "Ver menos"). */
  rotulosDoAcordeao?: RotulosDoAcordeao;
  /** Lista de condições embaixo do texto, cada uma marcada como cumprida ou não. Prefira mostrar requisitos fora do alerta. */
  itens?: { texto: React.ReactNode; cumprido: boolean }[];
  /** Prefixos lidos pelos leitores de tela antes de cada condição. */
  rotulosDosItens?: { cumprido: string; pendente: string };
  /** Nome do botão de 3 pontinhos que guarda a ação secundária quando as ações não cabem lado a lado. */
  rotuloMaisAcoes?: string;
};

function AlertaComAcao({
  tom = "info",
  titulo,
  icone,
  acoes,
  onFechar,
  rotuloFechar = "Fechar",
  destaque: _destaque,
  ocultarIconeNoCelular = false,
  recolhivel,
  rotulosDoAcordeao,
  itens,
  rotulosDosItens = { cumprido: "Cumprido: ", pendente: "Ainda não cumprido: " },
  rotuloMaisAcoes = "Mais ações",
  className,
  children,
  ...props
}: AlertaComAcaoProps) {
  const Icone = ICONE_DO_TOM[tom];
  const estado = useDescricaoRecolhivel(acoes != null ? false : recolhivel, children != null, rotulosDoAcordeao);
  return (
    <ContextoDoAlerta.Provider value={tom}>
      <div
        data-slot="alerta-com-acao"
        data-tom={tom}
        role={tom === "aviso" || tom === "erro" ? "alert" : "status"}
        className={cn(
          variaveisDoTom({ tom }),
          "[--alerta-tinta:color-mix(in_oklab,var(--alerta-cor)_var(--alerta-fundo),transparent)]",
          "@container/alerta relative grid h-fit w-full self-start grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-3 text-wrap rounded-lg border border-[color:color-mix(in_oklab,var(--alerta-cor)_22%,transparent)] bg-card bg-[image:linear-gradient(var(--alerta-tinta),var(--alerta-tinta))] px-4 py-3 text-left text-body-sm leading-5",
          ocultarIconeNoCelular && "max-sm:grid-cols-[minmax(0,1fr)]",
          onFechar && !estado.ativo && "pr-12",
          className,
        )}
        {...props}
      >
        <span aria-hidden data-slot="alerta-com-acao-icone" className={cn(baseDoIconeDoAlerta, ocultarIconeNoCelular && "max-sm:hidden")}>
          {icone ?? <Icone />}
        </span>
        <div data-slot="alerta-com-acao-conteudo" className={cn("flex min-h-10 min-w-0 flex-col justify-center", ocultarIconeNoCelular && "max-sm:min-h-0")}>
          <div data-slot="alerta-com-acao-titulo" className="min-w-0 font-bold text-[color:var(--alerta-texto)]">
            {semViuvasNos(titulo)}
          </div>
          {children != null && (
            <CorpoRecolhivel data-slot="alerta-com-acao-descricao" estado={estado}>
              <div className="text-muted-foreground [&_strong]:font-bold [&_strong]:text-current [&>p+p]:mt-1 [&_ol]:m-0 [&_ol]:mt-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:m-0 [&_ul]:mt-1 [&_ul]:list-disc [&_ul]:pl-5 [&_li+li]:mt-1 [&_li::marker]:font-bold [&_li::marker]:text-current">
                {semViuvasNos(children)}
              </div>
            </CorpoRecolhivel>
          )}
          {estado.ativo && <LinkDoAcordeao estado={estado} />}
          {/* Condições embaixo do texto, em cartões brancos (cumprida: check verde; pendente: relógio). */}
          {itens && itens.length > 0 && (
            <ul data-slot="alerta-com-acao-itens" className="m-0 mt-3 flex min-w-0 list-none flex-wrap gap-2 p-0">
              {itens.map((it, i) => (
                <li
                  key={i}
                  data-cumprido={it.cumprido}
                  className="flex min-w-0 items-center gap-2 rounded-md border border-[color:color-mix(in_oklab,var(--alerta-cor)_12%,transparent)] bg-card px-3 py-1.5 text-body-sm text-foreground shadow-[var(--shadow-xs)] @max-[30rem]/alerta:w-full"
                >
                  <span
                    aria-hidden
                    className={cn("flex size-6 shrink-0 items-center justify-center rounded-full [&>svg]:size-3.5", it.cumprido ? "bg-[color:color-mix(in_oklab,var(--success)_16%,var(--card))] text-[color:var(--success-text,var(--success))]" : "bg-muted text-muted-foreground")}
                  >
                    {it.cumprido ? <Check strokeWidth={3} /> : <Clock />}
                  </span>
                  <span className="min-w-0">
                    <span className="sr-only">{it.cumprido ? rotulosDosItens.cumprido : rotulosDosItens.pendente}</span>
                    {it.texto}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Ações sempre embaixo do texto, na coluna do texto (alinhadas com o título, nunca com o ícone), lado a lado e
            centralizadas na altura uma da outra: link à esquerda, botão cheio à direita. Distância até o texto: 4 px
            quando só há links (o link tem 32 px de altura, então o texto dele fica a cerca de 10 px da descrição) e
            8 px quando há botão cheio. */}
        {acoes != null && (
          <AcoesDoAlerta acoes={acoes} ocultarIconeNoCelular={ocultarIconeNoCelular} rotuloMaisAcoes={rotuloMaisAcoes} />
        )}
        {/* Alerta com seta (acordeão) não se fecha: o "x" só aparece fora do acordeão. */}
        {onFechar && !estado.ativo && <BotaoFecharDoAlerta onClick={onFechar} rotulo={rotuloFechar} className={cn("top-4 toque:top-2.5", ocultarIconeNoCelular && "max-sm:!top-0")} />}
      </div>
    </ContextoDoAlerta.Provider>
  );
}

/** Separa as ações: a principal (BotaoDoAlerta e o que não for LinkDoAlerta) e as secundárias (LinkDoAlerta). */
function separarAcoes(acoes: React.ReactNode) {
  const lista: React.ReactNode[] = [];
  const abrir = (n: React.ReactNode) =>
    React.Children.forEach(n, (c) => {
      if (React.isValidElement(c) && c.type === React.Fragment) abrir((c.props as { children?: React.ReactNode }).children);
      // Cada ação ganha uma chave, porque elas são mostradas em duas listas (secundárias e principal).
      else if (c != null && c !== false) lista.push(React.isValidElement(c) && c.key == null ? React.cloneElement(c, { key: `acao-${lista.length}` }) : c);
    });
  abrir(acoes);
  const ehLink = (c: React.ReactNode) => React.isValidElement(c) && c.type === LinkDoAlerta;
  return { principais: lista.filter((c) => !ehLink(c)), secundarias: lista.filter(ehLink) as React.ReactElement<LinkDoAlertaProps>[] };
}

/** Linha das ações: lado a lado, nunca uma embaixo da outra, as secundárias (LinkDoAlerta) à esquerda e a principal à
 *  direita. Quando não cabem, as secundárias vão para o botão redondo de 3 pontinhos, no mesmo lugar (à esquerda), que
 *  abre o menu do DS; voltam para a linha quando há espaço de novo. A largura de que a linha inteira precisa fica
 *  guardada, para a decisão não ficar indo e voltando. */
function AcoesDoAlerta({
  acoes,
  ocultarIconeNoCelular,
  rotuloMaisAcoes,
}: {
  acoes: React.ReactNode;
  ocultarIconeNoCelular: boolean;
  rotuloMaisAcoes: string;
}) {
  const { principais, secundarias } = separarAcoes(acoes);
  const ref = React.useRef<HTMLDivElement>(null);
  const precisa = React.useRef(0);
  const [recolher, setRecolher] = React.useState(false);
  const temSecundarias = secundarias.length > 0;
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !temSecundarias) return;
    const medir = () => {
      const largura = el.clientWidth;
      setRecolher((agora) => {
        if (!agora) {
          if (el.scrollWidth > largura + 1) { precisa.current = el.scrollWidth; return true; }
          return false;
        }
        return largura < precisa.current;
      });
    };
    medir();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(medir) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [temSecundarias, recolher]);
  return (
    <div
      ref={ref}
      data-slot="alerta-com-acao-acoes"
      data-recolhidas={recolher ? "" : undefined}
      className={cn(
        "col-start-2 mt-1 flex min-w-0 flex-nowrap items-center has-[[data-slot=botao-do-alerta]]:mt-2 [&>[data-slot=link-do-alerta]]:px-0",
        recolher ? "gap-x-2" : "gap-x-4",
        temSecundarias && !recolher && "[&>*]:shrink-0",
        ocultarIconeNoCelular && "max-sm:col-start-1",
      )}
    >
      {!recolher && secundarias}
      {recolher && (
        <DropdownMenu>
          <Dica texto={rotuloMaisAcoes} abrirNoToque={false}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label={rotuloMaisAcoes}
                data-slot="alerta-mais-acoes"
                data-alvo-compacto
                className={cn(
                  "[--alerta-botao:color-mix(in_srgb,var(--alerta-cor)_var(--alerta-base),var(--card))] [--alerta-texto-botao:color-mix(in_srgb,var(--alerta-texto)_70%,var(--foreground))]",
                  "relative flex size-8 shrink-0 items-center justify-center rounded-full [&_svg]:size-4",
                  areaDeToque,
                  "bg-[color:var(--alerta-botao)] text-[color:var(--alerta-texto-botao)] hover:bg-[color:color-mix(in_srgb,var(--alerta-cor)_6%,var(--alerta-botao))] data-[state=open]:bg-[color:color-mix(in_srgb,var(--alerta-cor)_6%,var(--alerta-botao))]",
                  transicao,
                  foco,
                )}
              >
                <EllipsisVertical aria-hidden />
              </button>
            </DropdownMenuTrigger>
          </Dica>
          <DropdownMenuContent align="start" className="min-w-48">
            {secundarias.map((l, i) => {
              const { children, onClick, disabled, asChild } = l.props;
              return (
                <DropdownMenuItem
                  key={i}
                  disabled={disabled}
                  asChild={asChild}
                  className="toque:min-h-11"
                  onSelect={onClick ? () => (onClick as () => void)() : undefined}
                >
                  {children}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {principais}
    </div>
  );
}

type BotaoDoAlertaProps = React.ComponentProps<"button"> & {
  /** Por padrão usa o tom do AlertaComAcao em volta. */
  tom?: TomDoAlerta;
  asChild?: boolean;
};

/** Ação principal do alerta: cheia no tom, com o mesmo fundo da base do ícone (a cor do estado a 18% sobre o card, 30%
 *  no aviso). 32 px de altura em todas as telas; no toque, a área de toque tem 44 px, por fora e sem aparecer. Texto e ícone na cor de texto do estado com 30% de --foreground (um tom mais fundo da mesma cor): só a
 *  cor de texto do estado ficava abaixo de 4,5:1 nesse fundo; assim passa de 4,5:1 nos temas claro e escuro, também
 *  com o mouse em cima, quando o fundo fica um pouco mais forte. */
function BotaoDoAlerta({ tom, asChild = false, className, ...props }: BotaoDoAlertaProps) {
  const tomDoContexto = React.useContext(ContextoDoAlerta);
  const tomFinal = tom ?? tomDoContexto ?? "info";
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="botao-do-alerta"
      data-tom={tomFinal}
      data-alvo-compacto
      className={cn(
        variaveisDoTom({ tom: tomFinal }),
        "[--alerta-botao:color-mix(in_srgb,var(--alerta-cor)_var(--alerta-base),var(--card))] [--alerta-texto-botao:color-mix(in_srgb,var(--alerta-texto)_70%,var(--foreground))]",
        "relative inline-flex min-h-8 max-w-full items-center justify-center gap-1.5 rounded-full border-[length:1.5px] border-transparent bg-[color:var(--alerta-botao)] px-3 py-1 text-left text-body-sm font-semibold leading-snug whitespace-nowrap text-[color:var(--alerta-texto-botao)]",
        "hover:bg-[color:color-mix(in_srgb,var(--alerta-cor)_6%,var(--alerta-botao))] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-disabled disabled:text-disabled-foreground aria-disabled:pointer-events-none aria-disabled:border-transparent aria-disabled:bg-disabled aria-disabled:text-disabled-foreground",
        // Ocupado (aria-busy): como o Button carregando, fica na cor do tom, um pouco esmaecido e sem clique.
        "aria-busy:pointer-events-none aria-busy:opacity-80",
        areaDeToque,
        transicao,
        foco,
        className,
      )}
      {...props}
    />
  );
}

type LinkDoAlertaProps = React.ComponentProps<"button"> & { asChild?: boolean };

/** Ação secundária do alerta: botão com cara de link, sublinhado, na cor de texto do tom do alerta em volta. Mesma
 *  altura do botão principal (32 px); no toque, a área de toque tem 44 px, por fora e sem aparecer. */
function LinkDoAlerta({ asChild = false, className, ...props }: LinkDoAlertaProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="link-do-alerta"
      data-alvo-compacto
      className={cn(
        "relative inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-full bg-transparent px-2 text-left text-body-sm font-semibold leading-snug text-[color:var(--alerta-texto,var(--alerta-texto-principal,var(--foreground)))] underline decoration-[color:color-mix(in_oklab,currentColor_35%,transparent)] underline-offset-4 hover:decoration-current [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        "disabled:cursor-not-allowed disabled:text-disabled-foreground disabled:no-underline aria-disabled:pointer-events-none aria-disabled:text-disabled-foreground aria-disabled:no-underline",
        areaDeToque,
        transicao,
        foco,
        className,
      )}
      {...props}
    />
  );
}

export { AlertaComAcao, BotaoDoAlerta, LinkDoAlerta, variaveisDoTom as variaveisDoAlerta };
export type { TomDoAlerta, AlertaComAcaoProps, BotaoDoAlertaProps, LinkDoAlertaProps };
