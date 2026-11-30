// Aba Resultado: "Quem chegou até onde" (Funil do DS) e um card por pergunta, agrupado por tema.
// Cada pergunta é um card que abre e fecha (Card + Collapsible do DS), com número, pergunta, quantas responderam,
// "Resumo" (Alert informativo do DS), o gráfico (Graficos.tsx), as notas e "Ver números".
// Desdobramentos (decisão da dona do produto, 30/11/2026): a pergunta feita só a quem deu certa resposta entra dentro do
// card da pergunta de onde vem, num Accordion do DS (um item por desdobramento); se um desdobramento desdobrar de novo,
// o novo entra num box dentro do item (card aninhado do DS: borda e fundo tonal, sem sombra). Cards lado a lado com a
// mesma altura (GradeDeCards); os largos e os que têm desdobramentos ocupam a linha inteira.
import * as React from "react";
import { ChevronDown, ClipboardList, GitBranch, Lightbulb } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { EstadoVazio } from "@/components/ui/estado-vazio";
import { GradeDeCards } from "@/components/ui/grade-de-cards";
import { TabelaDeDados } from "@/components/ui/graficos-inteligencia";
import { CardComCabecalho } from "@/components/ui/painel-dados";
import { plural, type DadosDoPainel } from "@/dados/pesquisas";
import { resultados, type CardDeResultado, type Leitura } from "@/dados/pesquisas-resultados";
import { GraficoDaPesquisa, VerNumeros } from "./Graficos";

export const LeituraEmTexto = ({ l }: { l: Leitura }) => <>{l.map((x, i) => (typeof x === "string" ? x : <strong key={i}>{x.b}</strong>))}</>;

const metaDe = (c: CardDeResultado) => [plural(c.base, "resposta", "respostas"), ...c.meta].join(" · ");

/** Para quem a pergunta foi feita (rótulo com o ícone de ramificação: 16 px, traço 1,75, cor secundária). */
function Condicao({ texto }: { texto: string }) {
  return (
    <p className="text-label font-semibold text-muted-foreground">
      <GitBranch aria-hidden className="mr-1.5 inline size-4 align-[-3px]" strokeWidth={1.75} />
      {texto}
    </p>
  );
}

/** O conteúdo de uma pergunta: Resumo, gráfico, notas, "outro" e "Ver números" (ou o estado vazio). */
function ConteudoDaPergunta({ c, imprimir }: { c: CardDeResultado; imprimir?: boolean }) {
  if (!c.base) return <EstadoVazio variante="lista" tamanho="sm" icone={<ClipboardList />} titulo="Ainda sem respostas aqui" descricao="O gráfico aparece com a primeira resposta a esta pergunta." />;
  return (
    <div className="grid gap-4">
      {c.leitura && (
        <Alert variant="info">
          <Lightbulb aria-hidden />
          <AlertTitle>Resumo</AlertTitle>
          <AlertDescription><p><LeituraEmTexto l={c.leitura} /></p></AlertDescription>
        </Alert>
      )}
      <GraficoDaPesquisa g={c.grafico} rotulo={c.titulo} />
      {(c.notas.length > 0 || c.outros.length > 0 || c.tabela) && (
        <div className="grid gap-3 border-t border-border pt-3">
          {c.notas.map((t) => <p key={t} className="text-body-sm text-muted-foreground">{t}</p>)}
          {c.outros.length > 0 && (
            <div className="grid gap-1">
              <p className="text-body-sm font-semibold text-foreground">O que escreveram em “outro”</p>
              <ul className="grid list-disc gap-1 pl-5 text-body-sm text-foreground">{c.outros.map((t, i) => <li key={i}>{t}</li>)}</ul>
            </div>
          )}
          {c.tabela && (imprimir ? <TabelaDeDados dados={c.tabela} legenda={"Números: " + c.titulo} /> : <VerNumeros tabela={c.tabela} legenda={"Números: " + c.titulo} />)}
        </div>
      )}
    </div>
  );
}

/** Desdobramento do desdobramento: um box dentro do item do accordion (card aninhado do DS), que pode ter outros dentro. */
function BoxDeDesdobramento({ c, imprimir }: { c: CardDeResultado; imprimir?: boolean }) {
  const id = "q-" + c.id;
  return (
    <Card className="gap-3 bg-muted/40 p-4 shadow-none sm:p-5" aria-labelledby={id} data-q={c.id}>
      {c.condicao && <Condicao texto={c.condicao} />}
      <div className="flex items-start gap-3">
        <Badge variant="outline" className="mt-0.5 shrink-0 bg-card tabular-nums">{c.num}</Badge>
        <div className="grid min-w-0 gap-1">
          <h5 id={id} className="text-body font-semibold text-foreground">{c.titulo}</h5>
          <p className="text-body-sm text-muted-foreground">{metaDe(c)}</p>
        </div>
      </div>
      <ConteudoDaPergunta c={c} imprimir={imprimir} />
      {c.filhos.map((f) => <BoxDeDesdobramento key={f.id} c={f} imprimir={imprimir} />)}
    </Card>
  );
}

/** Os desdobramentos de uma pergunta principal: um item de Accordion por desdobramento (o primeiro vem aberto). */
function Desdobramentos({ filhos, imprimir }: { filhos: CardDeResultado[]; imprimir?: boolean }) {
  const todos = filhos.map((f) => f.id);
  const [abertos, setAbertos] = React.useState<string[]>(todos.slice(0, 1));
  return (
    <div className="grid gap-1 border-t border-border pt-4">
      <p className="flex items-center gap-2 text-label font-semibold tracking-[0.08em] text-muted-foreground uppercase">
        <GitBranch aria-hidden className="size-4" strokeWidth={1.75} />
        {filhos.length === 1 ? "Desdobramento desta pergunta" : "Desdobramentos desta pergunta"}
      </p>
      <Accordion type="multiple" value={imprimir ? todos : abertos} onValueChange={setAbertos}>
        {filhos.map((f) => (
          <AccordionItem key={f.id} value={f.id} data-q={f.id}>
            <AccordionTrigger className="items-start hover:no-underline [&>svg]:mt-1">
              <span className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-left">
                <Badge variant="outline" className="row-span-3 mt-0.5 shrink-0 self-start tabular-nums">{f.num}</Badge>
                {f.condicao && <span className="text-label font-semibold text-muted-foreground"><GitBranch aria-hidden className="mr-1.5 inline size-4 align-[-3px]" strokeWidth={1.75} />{f.condicao}</span>}
                <span className="text-body font-semibold text-foreground">{f.titulo}</span>
                <span className="text-body-sm font-normal text-muted-foreground">{metaDe(f)}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="grid gap-4 pb-6 sm:pl-12">
              <ConteudoDaPergunta c={f} imprimir={imprimir} />
              {f.filhos.map((n) => <BoxDeDesdobramento key={n.id} c={n} imprimir={imprimir} />)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

/** Card da pergunta principal: abre e fecha pelo cabeçalho; dentro, o conteúdo e os desdobramentos. */
export function CardDaPergunta({ c, imprimir }: { c: CardDeResultado; imprimir?: boolean }) {
  const [aberto, setAberto] = React.useState(true);
  const idDoTitulo = "q-" + c.id;
  const n = c.filhos.length;
  return (
    <Collapsible open={imprimir || aberto} onOpenChange={setAberto} asChild>
      <Card className="gap-0" aria-labelledby={idDoTitulo} data-q={c.id}>
        <CollapsibleTrigger
          className="group flex w-full items-start gap-3 rounded-xl px-6 py-6 text-left transition-colors hover:bg-muted/30 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring max-sm:px-4 max-sm:py-5"
          aria-label={(aberto ? "Fechar: " : "Abrir: ") + c.titulo}
        >
          <Badge variant="outline" className="mt-0.5 shrink-0 tabular-nums">{c.num}</Badge>
          <span className="grid min-w-0 flex-1 gap-1">
            <h3 id={idDoTitulo} className="text-body font-semibold text-foreground">{c.titulo}</h3>
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-muted-foreground">
              {metaDe(c)}
              {n > 0 && <Badge variant="secondary" className="gap-1"><GitBranch aria-hidden className="size-3.5" strokeWidth={1.75} />{n} {n === 1 ? "desdobramento" : "desdobramentos"}</Badge>}
            </span>
          </span>
          {!imprimir && <ChevronDown aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none" />}
        </CollapsibleTrigger>
        <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down motion-reduce:animate-none">
          <CardContent className="grid gap-4 pb-6 max-sm:px-4 max-sm:pb-5">
            <ConteudoDaPergunta c={c} imprimir={imprimir} />
            {n > 0 && <Desdobramentos filhos={c.filhos} imprimir={imprimir} />}
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
/** Cards de um tema: os normais lado a lado (mesma altura); um card largo ocupa a linha inteira, na ordem das perguntas. */
export function GradeDePerguntas({ cards, imprimir }: { cards: CardDeResultado[]; imprimir?: boolean }) {
  const blocos: CardDeResultado[][] = [];
  cards.forEach((c) => { const ult = blocos[blocos.length - 1]; if (c.largo || !ult || ult[0].largo) blocos.push([c]); else ult.push(c); });
  return (
    <div className="grid gap-4">
      {blocos.map((b) => (b[0].largo ? <CardDaPergunta key={b[0].id} c={b[0]} imprimir={imprimir} /> : (
        <GradeDeCards key={b[0].id} colunas={{ base: 1, lg: 2 }} layout={imprimir ? "lista" : "auto"}>{b.map((c) => <CardDaPergunta key={c.id} c={c} imprimir={imprimir} />)}</GradeDeCards>
      )))}
    </div>
  );
}

export function Resultados({ d, imprimir }: { d: DadosDoPainel; imprimir?: boolean }) {
  const m = React.useMemo(() => resultados(d), [d]);
  if (m.vazio) {
    return <Card><CardContent className="pt-6"><EstadoVazio icone={<ClipboardList />} titulo="Ainda não há respostas" descricao="Compartilhe o link. Cada participação aparece aqui na hora, e o sino avisa quando chegar uma nova." /></CardContent></Card>;
  }
  return (
    <div className="grid gap-8 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300">
      <CardComCabecalho icone={<ClipboardList />} titulo="Quem chegou até onde" descricao="Da entrada na pesquisa até o pedido de avisos sobre o lançamento.">
        <div className="grid gap-4">
          <GraficoDaPesquisa g={{ tipo: "funil", etapas: m.funil.etapas }} rotulo="Quem chegou até onde" />
          <p className="text-body-sm text-muted-foreground">{m.funil.nota}</p>
        </div>
      </CardComCabecalho>
      {m.temas.map((t, i) => (
        <section key={t.nome || "soltos-" + i} aria-labelledby={t.nome ? "tema-" + i : undefined} className="grid gap-4">
          {t.nome && (
            <div className="grid gap-1">
              <h2 id={"tema-" + i} className="text-h4 font-bold text-foreground">{t.nome}</h2>
              <p className="text-body-sm text-muted-foreground">{t.sub}</p>
            </div>
          )}
          <GradeDePerguntas cards={t.cards} imprimir={imprimir} />
        </section>
      ))}
      <p className="text-body-sm text-muted-foreground">{m.notaFinal}</p>
    </div>
  );
}
