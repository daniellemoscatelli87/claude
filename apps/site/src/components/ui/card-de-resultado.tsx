"use client";

import * as React from "react";
import { ChevronDown, ClipboardList, Trophy } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { Card, CardContent, CardHeader } from "./card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible";
import { EstadoVazio } from "./estado-vazio";
import { BarrasOrdenadas, TabelaDeDados, type DadosDaTabela, type Formatador } from "./graficos-inteligencia";
import { CardIndicador } from "./painel-dados";
import { Skeleton } from "./skeleton";
import { useIsMobile } from "./use-mobile";

/**
 * Card de resultado e resumo de resultado (30/11/2026, decisão da dona do produto: "Modelo A, inclusive essa arquitetura
 * de informação desse card como um todo"). Mostra o resultado de uma pergunta, de um comparativo ou de qualquer
 * distribuição com uma resposta que se destaca, sempre na mesma ordem:
 *   1. cabeçalho: rótulo pequeno ("Pergunta 6"), o título (a pergunta) e a linha de contexto ("48 responderam");
 *   2. o resumo (ResumoDeResultado): o número em destaque num CardIndicador, com o que ele mede em cima ("Resposta mais
 *      escolhida") e a resposta embaixo ("Preços mais atrativos"), com o ícone informativo (colorido na base cinza);
 *   3. o gráfico: barras (BarrasOrdenadas, a 1ª na cor da marca e as outras em cinza, valor escrito no fim) ou outro
 *      gráfico do DS em children;
 *   4. notas, um conteúdo extra (por exemplo, o que escreveram em "outro") e "Ver números" (a tabela, recolhida).
 * No celular, com recolherNoCelular, o gráfico, as notas e os números ficam recolhidos e abrem pelo botão do
 * cabeçalho; o resumo fica sempre à vista. Do tablet em diante, tudo à vista.
 * Quando usar: resultado de pesquisa por pergunta, comparativo com um vencedor claro, qualquer "qual foi o mais …".
 * Quando não usar: quando a conclusão é uma frase que pede contexto e próximo passo (use o DescobertaVisual); para um
 * número solto de painel (use o CardIndicador); quando nenhuma resposta se destaca (não invente um resumo: deixe sem).
 * Mesma API nos dois design systems (FindLook e Dani Moscatelli).
 */

/* ── Resumo de resultado ─────────────────────────────────────── */

export type ResumoDeResultadoProps = {
  /** O que o número mede. Padrão: "Resposta mais escolhida". */
  rotulo?: string;
  /** O número em destaque (em pontos percentuais com o formato padrão: 60 vira "60%"). */
  valor: number;
  /** "percentual" (padrão) ou "numero". Para nota, moeda ou outro formato, use `formatar`. */
  formato?: "numero" | "percentual";
  formatar?: (n: number) => string;
  /** A resposta que o número descreve ("Preços mais atrativos"), em destaque embaixo do número. */
  apoio?: React.ReactNode;
  /**
   * Ícone Lucide que identifica o tipo de informação (padrão: Trophy). Regra dos três estados da dona do produto
   * (28/11/2026): o resumo informa e não se toca, então o ícone é colorido (--primary-text) na base cinza clara (--muted).
   */
  icone?: React.ReactNode;
  className?: string;
};

/**
 * Resumo de resultado: o CardIndicador do DS com o recheio do "resumo" (rótulo do que se mede, o número grande e a
 * resposta). Existe como peça própria só para fixar esse uso (rótulo, ícone de troféu colorido na base cinza, percentual
 * por padrão, resposta em destaque) e para ser usado também fora do CardDeResultado (num painel, ao lado de outros indicadores).
 */
export function ResumoDeResultado({ rotulo = "Resposta mais escolhida", valor, formato = "percentual", formatar, apoio, icone, className }: ResumoDeResultadoProps) {
  const base = React.isValidElement<{ className?: string }>(icone) ? icone : <Trophy />;
  // Ícone informativo: colorido na base cinza (a base cinza vem do CardIndicador; a cor vai no próprio ícone).
  const informativo = React.cloneElement(base, { className: cn(base.props.className, "text-[var(--primary-text,var(--primary))]"), "data-icone-informativo": "" } as { className?: string });
  return (
    <CardIndicador
      icone={informativo}
      rotulo={rotulo}
      valor={valor}
      formato={formato}
      formatar={formatar}
      apoio={apoio ? <span className="font-semibold text-foreground">{apoio}</span> : undefined}
      className={cn("min-w-0", className)}
    />
  );
}

/* ── Card de resultado ───────────────────────────────────────── */

export type ItemDoResultado = { rotulo: string; valor: number };

export type CardDeResultadoProps = Omit<React.ComponentProps<"div">, "title" | "children"> & {
  /** Rótulo pequeno acima do título ("Pergunta 6", "Perfil"). */
  rotulo?: React.ReactNode;
  /** O título do card: a pergunta ou o que está sendo comparado. */
  titulo: string;
  /** Quantas pessoas responderam: vira "48 responderam" (ou "1 respondeu") no começo da linha de contexto. */
  respostas?: number;
  /** O resto da linha de contexto ("até 3 escolhas por pessoa"; ou "Quantas lojas cada região tem."). */
  contexto?: React.ReactNode;
  /** O resumo: o número em destaque. Sem resumo, o card vai direto ao gráfico. */
  resumo?: ResumoDeResultadoProps;
  /** Barras prontas (BarrasOrdenadas): a 1ª em destaque na cor da marca, as outras em cinza, o valor no fim. */
  itens?: ItemDoResultado[];
  /** Formata o valor escrito no fim de cada barra ("60%", "60% · 29"). */
  formatar?: Formatador;
  /** Ordena as barras do maior para o menor (padrão: sim). Escala com ordem própria: false e `destaque`. */
  ordenar?: boolean;
  /** Destaca estes itens (pelo rótulo) em vez do 1º. */
  destaque?: string | string[];
  /** Outro gráfico do DS no lugar das barras (rosca, barras 100%, pirulito…). */
  children?: React.ReactNode;
  /** Notas curtas embaixo do gráfico (como a soma passa de 100%, quem viu a pergunta). */
  notas?: React.ReactNode[];
  /** Conteúdo extra depois das notas (por exemplo, a lista do que escreveram em "outro"). */
  extra?: React.ReactNode;
  /** "Ver números": a tabela do gráfico, recolhida. */
  dados?: DadosDaTabela;
  /** No celular (abaixo de 768 px), recolhe gráfico, notas e números; abrem pelo botão do cabeçalho. Padrão: não. */
  recolherNoCelular?: boolean;
  /** Tudo aberto e a tabela à vista, sem botões (impressão e exportação). */
  expandido?: boolean;
  /** Sem respostas: mostra o estado vazio no lugar do resumo e do gráfico. Padrão: respostas === 0. */
  vazio?: boolean;
  /** Enquanto os números chegam: esqueleto do resumo e das barras. */
  carregando?: boolean;
  /** Nível do título (padrão 3). */
  nivel?: 2 | 3 | 4;
  rotulos?: {
    resumo?: string;
    verNumeros?: string;
    mostrar?: string;
    esconder?: string;
    vazioTitulo?: string;
    vazioDescricao?: string;
    carregando?: string;
  };
};

const ROTULOS = {
  resumo: "Resumo",
  verNumeros: "Ver números",
  mostrar: "Mostrar gráfico e números",
  esconder: "Esconder gráfico e números",
  vazioTitulo: "Ainda sem respostas aqui",
  vazioDescricao: "O gráfico aparece com a primeira resposta.",
  carregando: "Carregando o resultado",
};

/** "Ver números": a tabela do gráfico (TabelaDeDados) dentro de um Collapsible, aberta por um botão discreto. */
function VerNumeros({ dados, rotulo, legenda }: { dados: DadosDaTabela; rotulo: string; legenda: string }) {
  const [aberto, setAberto] = React.useState(false);
  return (
    <Collapsible open={aberto} onOpenChange={setAberto} className="grid gap-2" data-ver-numeros="">
      <CollapsibleTrigger asChild>
        <Button type="button" variant="ghost" size="sm" className="w-fit px-2">
          <ChevronDown aria-hidden className={cn("transition-transform duration-[var(--duration-normal)] motion-reduce:transition-none", aberto && "rotate-180")} />
          {rotulo}
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0">
        <TabelaDeDados dados={dados} legenda={legenda} />
      </CollapsibleContent>
    </Collapsible>
  );
}

/**
 * Card de resultado: cabeçalho (rótulo, título, quantos responderam), o resumo em destaque (ResumoDeResultado), o
 * gráfico (barras ou children), notas e "Ver números". Card do DS só de borda; o resumo é um CardIndicador dentro dele.
 */
export function CardDeResultado({
  rotulo, titulo, respostas, contexto, resumo, itens, formatar, ordenar = true, destaque, children, notas, extra, dados,
  recolherNoCelular = false, expandido = false, vazio, carregando = false, nivel = 3, rotulos, className, id, ...props
}: CardDeResultadoProps) {
  const r = { ...ROTULOS, ...rotulos };
  const celular = useIsMobile();
  const [aberto, setAberto] = React.useState(false);
  const base = React.useId();
  const idDoTitulo = (id ?? base) + "-titulo";
  const idDoCorpo = (id ?? base) + "-corpo";
  const semRespostas = vazio ?? respostas === 0;
  const podeRecolher = recolherNoCelular && celular && !expandido && !semRespostas && !carregando;
  const mostrarCorpo = !podeRecolher || aberto;
  const Titulo = `h${nivel}` as "h3";
  const linha = [respostas !== undefined ? (respostas === 1 ? "1 respondeu" : `${respostas.toLocaleString("pt-BR")} responderam`) : null, contexto]
    .filter((x) => x !== null && x !== undefined && x !== "");
  const temNotas = (notas && notas.length > 0) || extra || dados;

  const grafico = children ?? (itens && itens.length > 0 ? (
    <BarrasOrdenadas rotulo={titulo} itens={itens} formatar={formatar} ordenar={ordenar} posicao={false} destaques={1} destaque={destaque} />
  ) : null);

  return (
    <Card id={id} data-card-de-resultado="" aria-labelledby={idDoTitulo} className={cn("min-w-0 gap-4", className)} {...props}>
      <CardHeader className="flex flex-row items-start gap-3">
        <div className="grid min-w-0 flex-1 gap-1">
          {rotulo && <p className="text-label font-semibold text-muted-foreground">{rotulo}</p>}
          <Titulo id={idDoTitulo} className="text-body font-bold leading-snug text-foreground [text-wrap:pretty]">{titulo}</Titulo>
          {linha.length > 0 && (
            <p className="text-body-sm text-muted-foreground">
              {linha.map((x, i) => <React.Fragment key={i}>{i > 0 && " · "}{x}</React.Fragment>)}
            </p>
          )}
        </div>
        {podeRecolher && (
          <Button
            type="button" variant="ghost" size="icon" className="-mr-2 -mt-2"
            aria-expanded={aberto} aria-controls={idDoCorpo}
            aria-label={`${aberto ? r.esconder : r.mostrar}: ${titulo}`}
            onClick={() => setAberto((v) => !v)}
          >
            <ChevronDown aria-hidden className={cn("transition-transform duration-[var(--duration-normal)] motion-reduce:transition-none", aberto && "rotate-180")} />
          </Button>
        )}
      </CardHeader>
      <CardContent className="grid gap-4">
        {carregando ? (
          <div role="status" aria-label={r.carregando} className="grid gap-4">
            <Skeleton className="h-32 w-full rounded-xl" />
            <div className="grid gap-3">
              {[78, 52, 34].map((w) => (
                <div key={w} className="grid gap-2"><Skeleton className="h-4 w-2/5" /><Skeleton className="h-2" style={{ width: `${w}%` }} /></div>
              ))}
            </div>
          </div>
        ) : semRespostas ? (
          <EstadoVazio variante="lista" tamanho="sm" nivel={4} icone={<ClipboardList />} titulo={r.vazioTitulo} descricao={r.vazioDescricao} className="px-0" />
        ) : (
          <>
            {resumo && (
              <div role="group" aria-label={r.resumo} className="max-w-md">
                <ResumoDeResultado {...resumo} />
              </div>
            )}
            {mostrarCorpo && (grafico || temNotas) && (
              <div id={idDoCorpo} className="grid gap-4 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-[var(--duration-slow)]">
                {grafico && <div className="min-w-0">{grafico}</div>}
                {temNotas && (
                  <div className="grid gap-3 border-t border-border pt-3">
                    {notas?.map((n, i) => <p key={i} className="text-body-sm text-muted-foreground">{n}</p>)}
                    {extra}
                    {dados && (expandido ? <TabelaDeDados dados={dados} legenda={`${r.verNumeros}: ${titulo}`} /> : <VerNumeros dados={dados} rotulo={r.verNumeros} legenda={`${r.verNumeros}: ${titulo}`} />)}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
