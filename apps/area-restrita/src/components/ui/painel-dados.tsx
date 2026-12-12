import * as React from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronRight as Seta, Clock, Info, Lock } from "lucide-react";
import { cn } from "./utils";
import { Card } from "./card";
import { Dica } from "./tooltip";
import { AcoesDoCard } from "./acoes-do-card";

/**
 * Dados do painel: ícone com base, card de indicador (KPI), card com cabeçalho de ícone, divisor suave e link "ver tudo";
 * também os cards de resumo, de nível e de informação, o anel de progresso e a lista de condições
 * (com os tons da regra de três estados).
 * Trazidos do FindLook Design System (ui/painel-dados.tsx) com as cores deste DS. Os cards são o Card do DS (só borda,
 * sem sombra parada, cantos do Card).
 */

const display = "font-[family-name:var(--font-display)]";
/* Superfície dos cards montados aqui (o mesmo desenho do Card do DS: só borda, sem sombra parada). */
const superficieDoCard = "border border-border bg-card text-card-foreground";
const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* ── Ícone com base (três estados) ──
   Bloco igual nos dois DS (Dani Moscatelli e FindLook); só os tamanhos da base mudam de um para o outro. */
/**
 * O tom diz o que o componente faz, nunca a importância do ícone:
 * clicavel: ícone colorido (--primary-text) na base colorida clara (--primary-muted). Para o que se pode tocar: card
 *           clicável, linha de lista clicável, link.
 * informativo: ícone colorido (--primary-text) na base cinza clara (--muted). Para o que só informa e não se toca:
 *           bloco de benefícios, card parado, cabeçalho de card que não é clicável.
 * desabilitado: ícone cinza na base cinza (--disabled e --disabled-foreground). Para card ou item desabilitado ou
 *           indisponível.
 * vidro: o informativo dentro de um card de vidro (GlassCard), sobre o fundo escuro com luzes: ícone colorido
 *           (--primary-text) numa base de vidro (branco translúcido com desfoque e borda clara), no lugar do cinza,
 *           que apagaria o vidro. No tema claro, vidro branco; no escuro, vidro claro sobre o grafite.
 * Nomes antigos, que continuam valendo: marca = clicavel; neutro = informativo.
 * Tons de estado (sucesso, aviso, erro, info): o ícone de um estado (pagamento confirmado, cadastro pendente, falha
 * na importação, novidade), na tinta clara do tom com o ícone na cor de texto do tom (3:1 ou mais). Use só quando o
 * ícone diz o estado.
 * Ícone sem base (inline, ao lado do texto) não usa este componente.
 */
type TomDoIcone = "clicavel" | "informativo" | "vidro" | "desabilitado" | "marca" | "neutro";
type TomDaBase = TomDoIcone | "sucesso" | "aviso" | "erro" | "info";
type TomResolvido = Exclude<TomDaBase, "marca" | "neutro">;
const CORES_DA_BASE: Record<TomResolvido, string> = {
  clicavel: "bg-[var(--primary-muted)] text-[var(--primary-text,var(--primary))]",
  informativo: "bg-muted text-[var(--primary-text,var(--primary))]",
  vidro: "border border-white/70 bg-white/50 text-[var(--primary-text,var(--primary))] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none",
  desabilitado: "bg-disabled text-disabled-foreground",
  sucesso: "bg-success-muted text-success-text",
  aviso: "bg-warning-muted text-warning-text",
  erro: "bg-error-muted text-error-text",
  info: "bg-info-muted text-info-text",
};
/** Troca os nomes antigos pelos novos: marca vira clicavel; neutro vira informativo. */
function resolverTomDoIcone(tom: TomDaBase): TomResolvido {
  return tom === "marca" ? "clicavel" : tom === "neutro" ? "informativo" : tom;
}
/** Tom de um ícone dentro de uma peça que não se toca (cabeçalho de card, estado vazio, item de registro): fica
 *  informativo, a não ser que a peça esteja desabilitada. Aceita os nomes antigos sem mudar o desenho para clicável. */
function tomSemClique(tom: TomDaBase | undefined): TomResolvido {
  if (!tom) return "informativo";
  const r = resolverTomDoIcone(tom);
  return r === "clicavel" ? "informativo" : r;
}
const TAMANHO_DA_BASE = { sm: "h-8 w-8 [&>svg]:h-4 [&>svg]:w-4", md: "h-10 w-10 [&>svg]:h-5 [&>svg]:w-5", lg: "h-12 w-12 [&>svg]:h-6 [&>svg]:w-6" };
function IconeComBase({ tom, tamanho = "md", redonda = false, children, className }: { tom: TomDaBase; tamanho?: keyof typeof TAMANHO_DA_BASE; redonda?: boolean; children: React.ReactNode; className?: string }) {
  const resolvido = resolverTomDoIcone(tom);
  return (
    <span
      aria-hidden
      data-slot="icone-com-base"
      data-tom={resolvido}
      className={cn(
        "flex shrink-0 items-center justify-center",
        redonda ? "rounded-full" : "rounded-md",
        CORES_DA_BASE[resolvido],
        TAMANHO_DA_BASE[tamanho],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ── Formatação pt-BR ────────────────────────────────────────── */
const fmtNumero = new Intl.NumberFormat("pt-BR");
function formatarNumero(n: number) { return fmtNumero.format(n); }
/** +18,6% / −4% (sinal sempre visível; vírgula decimal). */
function formatarVariacao(n: number) {
  const abs = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(Math.abs(n));
  return `${n > 0 ? "+" : n < 0 ? "−" : ""}${abs}%`;
}

/* ── Variação (seta + texto; nunca só cor) ───────────────────── */
function Variacao({ valor, comparacao, className }: { valor: number; comparacao?: string; /** Mantida por compatibilidade com o DS FindLook: não muda o desenho. */ pilula?: boolean; className?: string }) {
  const sobe = valor >= 0;
  const Icone = sobe ? ArrowUpRight : ArrowDownRight;
  const leitura = `${sobe ? "Alta" : "Queda"} de ${formatarVariacao(Math.abs(valor)).replace("+", "")}${comparacao ? ` ${comparacao}` : ""}`;
  return (
    <span data-slot="variacao" className={cn("inline-flex items-center gap-1 text-body-sm font-semibold", sobe ? "text-success-text" : "text-primary-text", className)}>
      <Icone aria-hidden className="h-4 w-4" />
      <span aria-hidden className="tabular-nums">{formatarVariacao(valor)}</span>
      {comparacao && <span aria-hidden className="ml-1 font-normal text-muted-foreground">{comparacao}</span>}
      <span className="sr-only">{leitura}</span>
    </span>
  );
}

/* ── Explicação acessível (toque, teclado e mouse): a Dica longa do DS ── */
function Explicacao({ termo, children }: { termo: string; children: React.ReactNode }) {
  // Dica longa do DS (padrão único de balões): abre no mouse, no foco e no toque, branca com borda e seta.
  return (
    <Dica variante="longa" texto={children}>
      <button type="button" aria-label={`O que é ${termo}?`} data-alvo-compacto="" className={cn("relative inline-flex h-6 w-6 items-center after:absolute after:-inset-2.5 after:content-[''] justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground", foco)}>
        <Info aria-hidden className="h-4 w-4" />
      </button>
    </Dica>
  );
}

/* ── Card de indicador (KPI) ─────────────────────────────────── */
type CardIndicadorProps = Omit<React.ComponentProps<"div">, "children"> & {
  icone: React.ReactNode;
  /** Número do indicador. null ou sem valor: a contagem não veio (mostra "–" e "Sem dado" para leitores de tela). */
  valor?: number | null;
  /** Motivo de não haver valor ("Dados insuficientes. Entra no cálculo quando houver histórico."). */
  semValor?: React.ReactNode;
  /** Linha discreta embaixo do número (peso, registros, contribuição…). */
  rodape?: React.ReactNode;
  /** Total de que o valor faz parte (48 de 75): aparece "de 75", menor, ao lado do número. */
  total?: number;
  rotulo: string;
  /**
   * Como o número aparece: "numero" (padrão, 1.234) ou "percentual" (o valor em pontos: 67 vira "67%").
   * Para outro formato (moeda, horas), passe `formatar`, que recebe o número e devolve o texto; ele vale também para o total.
   */
  formato?: "numero" | "percentual";
  formatar?: (n: number) => string;
  /** Linha curta de contexto, embaixo do número ("nos últimos 7 dias"). */
  apoio?: React.ReactNode;
  variacao?: number;
  comparacao?: string;
  explicacao?: React.ReactNode;
  /** Selo de estado embaixo do número (Badge do DS: "3 não respondidas"). */
  selo?: React.ReactNode;
  /** Ação no rodapé do card (LinkVerTudo), separada por um DivisorSuave, à direita (regra da ação nos cards). */
  acao?: React.ReactNode;
  /** Base do ícone pela regra dos três estados: o card parado fica "informativo" (ícone colorido na base
   *  cinza) e o card com href, "clicavel" (ícone colorido na base colorida), sozinho. Passe "desabilitado" para um
   *  indicador indisponível. Os nomes antigos ("marca", "neutro") continuam aceitos e seguem a mesma regra. */
  tom?: TomDoIcone;
  /**
   * Card clicável: o card inteiro leva ao detalhe (o rótulo é o link, esticado sobre o card). Use no lugar de um link
   * "Ver …" que repetiria o rótulo. Hover: borda --border-strong (cinza, nunca rosa) e fundo --row-hover; foco: anel no card inteiro.
   */
  href?: string;
  /** Elemento do link do card clicável (padrão "a"; use o Link do roteador do produto). */
  as?: React.ElementType;
  /**
   * Compacto: respiro de 16 px e ícone de 32 px, para 4 cards lado a lado em contêineres a partir de ~44rem (cada card
   * com ~168 px) ou 2 × 2 no celular. Rótulo de uma palavra ou duas, número e uma linha curta de contexto.
   */
  compacto?: boolean;
  /** No celular (abaixo de 640 px), mostra só rótulo e número: esconde ícone, apoio, variação e selo (no 2 × 2 do celular o
   *  rótulo usa a largura toda do card e nunca é cortado pelo ícone). */
  soNumeroNoCelular?: boolean;
};

/**
 * Card de indicador: rótulo em cima à esquerda, ícone com base no canto superior direito e, logo abaixo, o número grande.
 * A linha do rótulo tem a altura de duas linhas de texto (a do ícone), então numa linha de cards os números ficam
 * alinhados mesmo quando um rótulo quebra. Depois vêm apoio, variação e selo; a ação, se houver, desce para o rodapé.
 * O ícone de explicação fica colado à última palavra do rótulo.
 * Use numa GradeDeCards com colunas pelo contêiner (não aperte: 4 lado a lado só com um contêiner de 66rem, cada card com
 * ~15,75rem e o rótulo numa linha; senão 2 × 2, e 1 no celular).
 */
function CardIndicador({ icone, valor, semValor, rodape, total, rotulo, formato = "numero", formatar, apoio, variacao, comparacao, explicacao, selo, acao, tom = "informativo", href, as, compacto = false, soNumeroNoCelular = false, className, ...props }: CardIndicadorProps) {
  const mostrar = (n: number) => (formatar ? formatar(n) : formato === "percentual" ? `${formatarNumero(n)}%` : formatarNumero(n));
  const extra = soNumeroNoCelular ? "max-sm:hidden" : undefined;
  const palavras = rotulo.split(" ");
  const ultima = palavras.pop() ?? "";
  const Link = as ?? "a";
  const textoDoRotulo = (
    <>
      {palavras.length > 0 && `${palavras.join(" ")} `}
      <span className="whitespace-nowrap">
        {ultima}
        {explicacao && <span className="relative z-10 ml-1 inline-flex align-middle"><Explicacao termo={rotulo}>{explicacao}</Explicacao></span>}
      </span>
    </>
  );
  return (
    <Card
      orientacao="vertical"
      data-indicador=""
      data-clicavel={href ? "" : undefined}
      className={cn(
        "relative min-w-0 gap-0",
        compacto ? "p-4" : "p-5",
        href && "cursor-pointer transition-[background-color,border-color] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:border-[var(--border-strong)] hover:bg-row-hover active:border-[var(--border-strong)] focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      <div className={cn("flex items-start justify-between", compacto ? "min-h-8 gap-3" : "min-h-10 gap-4", soNumeroNoCelular && "max-sm:min-h-10")}>
        <p className={cn("min-w-0 pt-1 font-medium leading-snug text-muted-foreground", compacto ? "text-body-sm" : "text-body")}>
          {href ? (
            // O link cobre o card inteiro (after:inset-0); o nome acessível é o rótulo seguido do número.
            <Link href={href} className="text-foreground outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']">{textoDoRotulo}</Link>
          ) : textoDoRotulo}
        </p>
        <IconeComBase tom={tomDoIndicador(tom, Boolean(href))} tamanho={compacto ? "sm" : "md"} className={extra}>{icone}</IconeComBase>
      </div>
      <div className="pt-2">
        <p className={cn("font-bold leading-none tracking-[-0.025em] tabular-nums text-foreground", "text-h2")}>
          {valor == null ? <><span aria-hidden>–</span><span className="sr-only">Sem dado</span></> : mostrar(valor)}
          {total !== undefined && valor != null && <span className="ml-1 text-body font-semibold tracking-normal text-muted-foreground">de {mostrar(total)}</span>}
        </p>
        {valor == null && semValor && <p className="mt-2 text-label leading-snug text-muted-foreground">{semValor}</p>}
        {apoio && <p className={cn("mt-2 text-body-sm leading-snug text-muted-foreground", extra)}>{apoio}</p>}
        {variacao !== undefined && <div className={cn("mt-2", extra)}><Variacao valor={variacao} comparacao={comparacao} /></div>}
        {selo && <div className={cn("mt-3 flex flex-wrap gap-2", extra)}>{selo}</div>}
        {rodape && <p className={cn("mt-2 text-label leading-snug text-muted-foreground", extra)}>{rodape}</p>}
      </div>
      {acao && (
        <div className="mt-auto pt-4">
          <DivisorSuave />
          <div className="flex flex-wrap justify-end gap-2 pt-3">{acao}</div>
        </div>
      )}
    </Card>
  );
}

/** Tom do ícone de um card que pode ou não ser clicável: com link, clicavel; sem link, informativo; desabilitado vale nos dois. */
function tomDoIndicador(tom: TomDaBase, clicavel: boolean): TomDaBase {
  const r = tomSemClique(tom);
  return clicavel && r === "informativo" ? "clicavel" : r;
}

/* ── Divisor suave ───────────────────────────────────────────── */
/**
 * Linha de 1 px que some nas laterais: degradê transparente → --border-strong → transparente, com o esmaecimento nos
 * últimos ~18% de cada lado. Separa partes de um card sem fechar uma caixa. `orientacao="vertical"`: a mesma linha
 * de cima para baixo, que some no alto e embaixo (ocupa a altura de quem a contém).
 */
function DivisorSuave({ className, orientacao = "horizontal" }: { className?: string; orientacao?: "horizontal" | "vertical" }) {
  return (
    <div
      aria-hidden
      data-slot="divisor-suave"
      data-orientacao={orientacao}
      className={cn(
        orientacao === "vertical"
          ? "h-full w-px shrink-0 bg-[linear-gradient(to_bottom,transparent,var(--border-strong)_18%,var(--border-strong)_82%,transparent)]"
          : "h-px w-full shrink-0 bg-[linear-gradient(to_right,transparent,var(--border-strong)_18%,var(--border-strong)_82%,transparent)]",
        className,
      )}
    />
  );
}

/* ── Card com cabeçalho de ícone ─────────────────────────────── */
/**
 * Card das páginas do painel (Card do DS, só borda): ícone com base, título e uma linha opcional de descrição; ação
 * opcional à direita, no alto; depois, o conteúdo. Fica embaixo do CabecalhoDaPagina. Um card por assunto.
 * O card não é clicável, então o ícone fica informativo (colorido na base cinza); tom="desabilitado"
 * para um card indisponível. Os nomes antigos ("marca", "neutro") continuam aceitos e ficam informativos.
 * cabecalho: "divisor" (padrão): o cabeçalho é separado do conteúdo por um DivisorSuave. "simples": sem divisor.
 * "destaque": um traço vertical na cor da marca entre o ícone e o título, com o título maior, para o card que fecha ou
 * resume uma seção.
 * sangria: o conteúdo vai de ponta a ponta do card (listas com hover de linha inteira, como a LinhaDeLista).
 * fundo "marca": card com degradê rosa claro e o conteúdo num painel branco (lista de ações em destaque da página).
 * iconeGrande: a base do ícone grande (itens de destaque), para cards de abertura de página.
 * rodape: a ação do card embaixo do conteúdo, na linha da ação (AcoesDoCard: divisor e o botão à direita).
 */
type EstiloDoCabecalhoDoCard = "divisor" | "simples" | "destaque";
type CardComCabecalhoProps = Omit<React.ComponentProps<"section">, "title"> & {
  icone: React.ReactNode;
  titulo: React.ReactNode;
  descricao?: React.ReactNode;
  acao?: React.ReactNode;
  tom?: TomDoIcone;
  cabecalho?: EstiloDoCabecalhoDoCard;
  fundo?: "card" | "marca";
  iconeGrande?: boolean;
  /** A ação do card, embaixo do conteúdo (ex.: "Ver detalhes"). */
  rodape?: React.ReactNode;
  nivel?: 2 | 3 | 4;
  sangria?: boolean;
  /** Id do título (aria-labelledby da seção). */
  idDoTitulo?: string;
};

function CardComCabecalho({ icone, titulo, descricao, acao, tom = "informativo", cabecalho = "divisor", fundo = "card", iconeGrande = false, rodape, nivel = 2, sangria = false, idDoTitulo, children, className, ...props }: CardComCabecalhoProps) {
  const gerado = React.useId();
  const tid = idDoTitulo ?? gerado;
  const Titulo = `h${nivel}` as "h2" | "h3" | "h4";
  const temConteudo = children !== undefined && children !== null && children !== false;
  const destaque = cabecalho === "destaque";
  return (
    <section aria-labelledby={tid} data-slot="card-com-cabecalho" data-cabecalho={cabecalho} className={cn("min-w-0", className)} {...props}>
      <Card orientacao="vertical" className={cn("@container h-full min-w-0 gap-0 py-5 sm:py-6", fundo === "marca" && "border-primary/10 bg-[linear-gradient(160deg,var(--primary-muted),var(--card)_75%)]")}>
        {/* Ícone, texto e ação na mesma linha: a ação fica à direita, centralizada com o texto, e o texto quebra dentro da
            coluna dele. Em card estreito (menos de 20rem), a ação desce para baixo do texto, na mesma borda esquerda dele;
            nunca volta para a borda do ícone (regra do DS). */}
        <div data-slot="cabecalho-do-card" className={cn("grid items-center gap-x-3 gap-y-2 px-5 sm:px-6", destaque ? "grid-cols-[auto_auto_minmax(0,1fr)]" : "grid-cols-[auto_minmax(0,1fr)]", acao && (destaque ? "@xs:grid-cols-[auto_auto_minmax(0,1fr)_auto]" : "@xs:grid-cols-[auto_minmax(0,1fr)_auto]"), temConteudo && (cabecalho === "simples" || destaque) && "mb-5")}>
          <IconeComBase tom={tomSemClique(tom)} tamanho={iconeGrande || destaque ? "lg" : "md"} className="self-start">{icone}</IconeComBase>
          {destaque && <span aria-hidden className="w-0.5 self-stretch rounded-full bg-primary" />}
          <div className="min-w-0 self-center">
            <Titulo id={tid} className={cn("font-bold leading-snug tracking-[-0.01em] text-foreground", destaque ? "text-h4" : "text-body-lg")}>{titulo}</Titulo>
            {descricao && <p className="mt-1 text-body-sm leading-snug text-muted-foreground">{descricao}</p>}
          </div>
          {acao && <div data-slot="acao-do-cabecalho" className={cn("flex min-w-0 flex-wrap items-center gap-2 justify-self-start @xs:row-start-1 @xs:justify-self-end", destaque ? "col-start-3 @xs:col-start-4" : "col-start-2 @xs:col-start-3")}>{acao}</div>}
        </div>
        {temConteudo && cabecalho === "divisor" && <DivisorSuave className="my-4 sm:my-5" />}
        {fundo === "marca" && temConteudo ? (
          <div data-slot="conteudo-do-card" className="mx-5 min-w-0 rounded-md bg-card px-2 py-1 shadow-[var(--shadow-xs)] sm:mx-6">{children}</div>
        ) : (
          <div data-slot="conteudo-do-card" className={cn("min-w-0", !sangria && "px-5 sm:px-6")}>{children}</div>
        )}
        {rodape && <AcoesDoCard data-slot="rodape-do-card" className="mx-5 mt-4 sm:mx-6">{rodape}</AcoesDoCard>}
      </Card>
    </section>
  );
}

/* ── Card de resumo ─────────────────────────────────────────── */
/** Card de resumo: duas ou três partes lado a lado, separadas por divisores (ex.: a classificação atual e o que já foi
 *  conquistado), e um destaque opcional à direita, em base rosa clara (ex.: o próximo objetivo ou uma tendência). Com
 *  `href` no destaque, ele vira um link com seta (card clicável). Em telas estreitas, as partes ficam uma embaixo da outra. */
function CardDeResumo({ partes, destaque, className }: {
  partes: { rotulo: React.ReactNode; conteudo: React.ReactNode }[];
  destaque?: { icone: React.ReactNode; titulo: React.ReactNode; texto?: React.ReactNode; href?: string; onClick?: React.MouseEventHandler<HTMLAnchorElement> };
  className?: string;
}) {
  const corpo = destaque && (
    <>
      <IconeComBase tom={destaque.href ? "clicavel" : "informativo"} tamanho="lg" className="bg-card">{destaque.icone}</IconeComBase>
      <span className="min-w-0 flex-1">
        <span className={`${display} block text-[1.0625rem] font-bold leading-snug text-foreground`}>{destaque.titulo}</span>
        {/* Sobre o rosa claro, o cinza do texto é um pouco mais escuro para manter o contraste de 4,5:1. */}
        {destaque.texto && <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[color:color-mix(in_oklab,var(--muted-foreground)_70%,var(--foreground))]">{destaque.texto}</span>}
      </span>
      {destaque.href && <Seta aria-hidden className="h-5 w-5 shrink-0 text-[var(--primary-text,var(--primary))] transition-transform group-hover:translate-x-0.5" />}
    </>
  );
  return (
    <section data-slot="card-de-resumo" className={cn("@container rounded-xl p-4 @xl:p-5", superficieDoCard, className)}>
      <div className="flex flex-col gap-4 @4xl:flex-row @4xl:items-stretch @4xl:gap-0">
        {partes.map((p, i) => (
          <div key={i} className={cn("min-w-0 @4xl:flex-1 @4xl:px-6 first:@4xl:pl-1", i > 0 && "border-t border-border pt-4 @4xl:border-l @4xl:border-t-0 @4xl:pt-0")}>
            <p className="m-0 text-[0.875rem] font-semibold text-foreground">{p.rotulo}</p>
            <div className="mt-2">{p.conteudo}</div>
          </div>
        ))}
        {destaque && (destaque.href ? (
          <a href={destaque.href} onClick={destaque.onClick} data-slot="destaque-do-resumo" className={cn("group flex items-center gap-4 rounded-lg bg-[var(--primary-muted)] p-4 transition-[box-shadow,transform] hover:shadow-[var(--shadow-xs)] motion-safe:hover:-translate-y-0.5 @4xl:ml-2 @4xl:w-[34%] @4xl:shrink-0", foco)}>{corpo}</a>
        ) : (
          <div data-slot="destaque-do-resumo" className="flex items-center gap-4 rounded-lg bg-[var(--primary-muted)] p-4 @4xl:ml-2 @4xl:w-[34%] @4xl:shrink-0">{corpo}</div>
        ))}
      </div>
    </section>
  );
}

/* ── Card de nível ──────────────────────────────────────────── */
/** Um nível de um programa (ex.: de vantagens): ícone, nome e requisito à esquerda; a lista de itens no meio (com check
 *  quando liberado, círculo vazio quando não); e a situação à direita (ex.: "Conquistadas 3 de 3" ou "A conquistar"). O
 *  nível atual ganha o fundo rosa claro. Com `href`, o card inteiro vira link (com seta). Textos e itens vêm do produto. */
function CardDeNivel({ icone, titulo, subtitulo, itens, situacao, atual = false, href, onClick, rotulos = { liberado: "Liberada: ", bloqueado: "Ainda não liberada: " }, className }: {
  icone: React.ReactNode; titulo: React.ReactNode; subtitulo?: React.ReactNode;
  itens: { texto: React.ReactNode; liberado: boolean }[];
  situacao: { liberado: boolean; titulo: React.ReactNode; texto?: React.ReactNode };
  atual?: boolean; href?: string; onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  rotulos?: { liberado: string; bloqueado: string }; className?: string;
}) {
  const conteudo = (
    <div className="flex flex-col gap-4 @3xl:flex-row @3xl:items-center @3xl:gap-6">
      <div className="flex min-w-0 items-center gap-3 @3xl:w-60 @3xl:shrink-0">
        <IconeComBase tom={href ? "clicavel" : "informativo"} tamanho="lg">{icone}</IconeComBase>
        <div className="min-w-0">
          <p className={`${display} m-0 text-[1.25rem] font-extrabold leading-tight text-foreground`}>{titulo}</p>
          {subtitulo && <p className="m-0 mt-0.5 text-[0.8125rem] text-muted-foreground">{subtitulo}</p>}
        </div>
      </div>
      <ul className="m-0 min-w-0 flex-1 list-none space-y-2 p-0 @3xl:border-l @3xl:border-border @3xl:pl-6">
        {itens.map((it, i) => (
          <li key={i} className="flex items-center gap-2.5 text-[0.875rem] text-foreground">
            {it.liberado
              ? <span aria-hidden className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="h-3 w-3" strokeWidth={3} /></span>
              : <span aria-hidden className="size-5 shrink-0 rounded-full border-2 border-[var(--border-strong,var(--border))]" />}
            <span className="min-w-0"><span className="sr-only">{it.liberado ? rotulos.liberado : rotulos.bloqueado}</span>{it.texto}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3 @3xl:shrink-0">
        <div className={cn("flex items-center gap-2.5 rounded-lg px-4 py-2.5", situacao.liberado ? "bg-[color:color-mix(in_oklab,var(--success)_12%,var(--card))]" : "bg-muted")}>
          <span aria-hidden className={cn("[&>svg]:size-5", situacao.liberado ? "text-[color:var(--success-text,var(--success))]" : "text-muted-foreground")}>{situacao.liberado ? <CheckCircle2 /> : <Lock />}</span>
          <span>
            <span className="block text-[0.875rem] font-bold text-foreground">{situacao.titulo}</span>
            {situacao.texto && <span className="block text-[0.75rem] text-muted-foreground">{situacao.texto}</span>}
          </span>
        </div>
        {href && <Seta aria-hidden className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />}
      </div>
    </div>
  );
  const classes = cn("@container block rounded-xl border p-4 @xl:p-5", atual ? "border-primary/25 bg-[linear-gradient(90deg,var(--primary-muted),var(--card))]" : "border-border bg-card", className);
  return href ? (
    <a data-slot="card-de-nivel" data-atual={atual} href={href} onClick={onClick} className={cn("group transition-[border-color,box-shadow] hover:border-primary/30 hover:shadow-[var(--shadow-xs)]", classes, foco)}>{conteudo}</a>
  ) : (
    <section data-slot="card-de-nivel" data-atual={atual} className={classes}>{conteudo}</section>
  );
}

/* ── Anel de progresso ──────────────────────────────────────── */
/** Anel de progresso genérico: quantos de um total já foram cumpridos (ex.: "1 de 4 requisitos cumpridos"), na cor da
 *  marca, com o número no centro. Sem as faixas fixas do AnelDePontuacao. O anel cresce ao aparecer (sem animação com
 *  "menos movimento"). */
function AnelDeProgresso({ valor, total, rotulo, tamanho = 136, className }: { valor: number; total: number; /** Texto embaixo do número (ex.: "requisitos cumpridos"). */ rotulo: string; tamanho?: number; className?: string }) {
  const r = 42, c = 2 * Math.PI * r;
  const pct = total > 0 ? Math.max(0, Math.min(1, valor / total)) : 0;
  const [visivel, setVisivel] = React.useState(false);
  React.useEffect(() => { const t = requestAnimationFrame(() => setVisivel(true)); return () => cancelAnimationFrame(t); }, []);
  return (
    <div data-slot="anel-de-progresso" role="img" aria-label={`${valor} de ${total} ${rotulo}`} className={cn("relative inline-flex shrink-0 items-center justify-center", className)} style={{ width: tamanho, height: tamanho }}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--muted)" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--primary)" strokeWidth="8" strokeLinecap="round" strokeDasharray={c}
          strokeDashoffset={c * (1 - (visivel ? pct : 0))} className="transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none" />
      </svg>
      <span aria-hidden className="absolute flex max-w-[70%] flex-col items-center text-center">
        <span className={`${display} block font-extrabold leading-none text-foreground`} style={{ fontSize: Math.round(tamanho * 0.19) }}>{valor} de {total}</span>
        <span className="mt-1 block text-[0.75rem] leading-tight text-muted-foreground">{rotulo}</span>
      </span>
    </div>
  );
}

/* ── Lista de condições ────────────────────────────────────── */
/** Condições lado a lado, em cartões brancos de mesma largura, cada uma marcada como cumprida (check verde) ou não
 *  (relógio cinza). Em telas estreitas, uma embaixo da outra. Os textos e os prefixos lidos pelos leitores de tela vêm do
 *  produto. */
function ListaDeCondicoes({ itens, rotulos = { cumprido: "Cumprido: ", pendente: "Ainda não cumprido: " }, className }: { itens: { texto: React.ReactNode; cumprido: boolean }[]; rotulos?: { cumprido: string; pendente: string }; className?: string }) {
  return (
    <ul data-slot="lista-de-condicoes" className={cn("@container m-0 grid list-none grid-cols-1 gap-3 p-0", itens.length === 2 ? "@xl:grid-cols-2" : itens.length >= 3 ? "@2xl:grid-cols-3" : "", className)}>
      {itens.map((it, i) => (
        <li key={i} data-cumprido={it.cumprido} className="flex min-w-0 items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-[0.875rem] text-foreground">
          <span aria-hidden className={cn("flex size-8 shrink-0 items-center justify-center rounded-full [&>svg]:size-4", it.cumprido ? "bg-[color:color-mix(in_oklab,var(--success)_16%,var(--card))] text-[color:var(--success-text,var(--success))]" : "bg-muted text-muted-foreground")}>
            {it.cumprido ? <Check strokeWidth={3} /> : <Clock />}
          </span>
          <span className="min-w-0"><span className="sr-only">{it.cumprido ? rotulos.cumprido : rotulos.pendente}</span>{it.texto}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── Card de informação (ícone grande + rótulo + valor em destaque) ── */
/** Uma informação só, em destaque, com o ícone à esquerda (ex.: "Próxima avaliação · 1 de dezembro"). O card não se
 *  toca: ícone informativo; tom="desabilitado" para uma informação indisponível. */
function CardDeInformacao({ icone, rotulo, valor, texto, tom = "informativo", className }: { icone: React.ReactNode; rotulo: React.ReactNode; valor: React.ReactNode; texto?: React.ReactNode; tom?: TomDoIcone; className?: string }) {
  return (
    <section data-slot="card-de-informacao" className={cn("@container flex items-center gap-4 rounded-xl p-5 @xl:px-6", superficieDoCard, className)}>
      <IconeComBase tom={tomSemClique(tom)} tamanho="lg">{icone}</IconeComBase>
      <div className="min-w-0">
        <p className="m-0 text-[1.0625rem] font-semibold text-foreground">{rotulo}</p>
        <p className={`${display} m-0 mt-0.5 text-[1.625rem] font-extrabold leading-tight tracking-[-0.02em] text-foreground`}>{valor}</p>
        {texto && <p className="m-0 mt-2 text-[0.875rem] text-muted-foreground">{texto}</p>}
      </div>
    </section>
  );
}

/* ── Link "ver tudo" ─────────────────────────────────────────── */
/**
 * Link "ver tudo" com seta. tom="marca" ou "clicavel" (padrão, --primary-text) para o principal; tom="neutro" ou
 * "informativo" (cinza) para o secundário. Sem href e com onClick, vira botão. as: o Link do roteador do produto. Alvo de pelo menos 24 px de altura (44 px no
 * celular, abaixo de 640 px).
 */
type LinkVerTudoProps = Omit<React.ComponentProps<"a">, "children"> & {
  children?: React.ReactNode;
  /** Nome acessível mais completo que o texto visível (deve conter o texto visível). */
  rotulo?: string;
  tom?: TomDoIcone;
  icone?: React.ReactNode;
  as?: React.ElementType;
};
function LinkVerTudo({ children = "Ver tudo", href, rotulo, onClick, tom = "marca", icone, as, className, ...props }: LinkVerTudoProps) {
  const classe = cn(
    "group inline-flex min-h-6 shrink-0 items-center gap-1 rounded-sm text-body-sm font-semibold toque:min-h-11 underline-offset-2 hover:underline [&>svg]:h-4 [&>svg]:w-4",
    tom === "marca" || tom === "clicavel" ? "text-primary-text" : "text-muted-foreground hover:text-foreground",
    foco,
    className,
  );
  const conteudo = (
    <>
      {icone && <span aria-hidden className="mr-1 inline-flex [&>svg]:h-4 [&>svg]:w-4">{icone}</span>}
      {children} <ArrowRight aria-hidden className="transition-transform motion-safe:group-hover:translate-x-0.5" />
    </>
  );
  if (href === undefined && onClick && !as) {
    return <button type="button" aria-label={rotulo} onClick={onClick as unknown as React.MouseEventHandler<HTMLButtonElement>} className={classe}>{conteudo}</button>;
  }
  const Elemento = as ?? "a";
  return <Elemento data-slot="link-ver-tudo" href={href ?? "#"} aria-label={rotulo} onClick={onClick} className={classe} {...props}>{conteudo}</Elemento>;
}

export { IconeComBase, resolverTomDoIcone, tomSemClique, CardIndicador, CardComCabecalho, DivisorSuave, LinkVerTudo, CardDeInformacao, ListaDeCondicoes, AnelDeProgresso, CardDeResumo, CardDeNivel, Variacao, Explicacao, formatarNumero, formatarVariacao };
export type { TomDoIcone, TomDaBase, EstiloDoCabecalhoDoCard, CardIndicadorProps, CardComCabecalhoProps, LinkVerTudoProps };
