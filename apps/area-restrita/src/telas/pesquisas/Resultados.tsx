// Aba Resultado: "Quem chegou até onde" e um card por pergunta, agrupado por tema. Cada card é o CardDeResultado do
// DS (decisão da dona do produto, 30/11/2026, "Modelo A"): rótulo ("Pergunta 6"), a pergunta, quantos responderam, o
// resumo em destaque (ResumoDeResultado: o que o número mede, o número e a resposta), o gráfico (Graficos.tsx), as
// notas, o que escreveram em "outro" e "Ver números". No celular, o gráfico e os números ficam recolhidos e abrem pelo
// botão do card (recolherNoCelular); o resumo fica à vista. Cards lado a lado com a mesma altura (GradeDeCards); os
// largos ocupam a linha inteira.
import * as React from "react";
import { ClipboardList, MapPin, Recycle, SearchX, Star, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CardDeResultado } from "@/components/ui/card-de-resultado";
import { EstadoVazio } from "@/components/ui/estado-vazio";
import { GradeDeCards } from "@/components/ui/grade-de-cards";
import { CardComCabecalho } from "@/components/ui/painel-dados";
import { fmt1, type DadosDoPainel } from "@/dados/pesquisas";
import { resultados, textoDaLeitura, type CardDeResultado as ModeloDoCard, type IconeDoResumo } from "@/dados/pesquisas-resultados";
import { GraficoDaPesquisa } from "./Graficos";

const ICONES: Record<IconeDoResumo, React.ReactNode> = {
  trofeu: <Trophy />, local: <MapPin />, nota: <Star />, "segunda-mao": <Recycle />, dificuldade: <SearchX />,
};

export function CardDaPergunta({ c, imprimir }: { c: ModeloDoCard; imprimir?: boolean }) {
  const r = c.resumo;
  // Sem número para destacar (ninguém marcou ainda), a frase da leitura vira a primeira nota.
  const notas = [...(!r && c.leitura ? [textoDaLeitura(c.leitura)] : []), ...c.notas];
  return (
    <CardDeResultado
      data-q={c.id}
      rotulo={typeof c.num === "number" || /^\d/.test(String(c.num)) ? `Pergunta ${c.num}` : c.num}
      titulo={c.titulo}
      respostas={c.base}
      contexto={c.meta.length ? c.meta.join(" · ") : undefined}
      resumo={r ? { rotulo: r.rotulo, valor: r.valor, apoio: r.apoio, icone: ICONES[r.icone], ...(r.nota ? { formatar: fmt1 } : {}) } : undefined}
      notas={notas}
      extra={c.outros.length > 0 ? (
        <div className="grid gap-1">
          <p className="text-body-sm font-semibold text-foreground">O que escreveram em “outro”</p>
          <ul className="grid list-disc gap-1 pl-5 text-body-sm text-foreground">{c.outros.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </div>
      ) : undefined}
      dados={c.tabela ?? undefined}
      recolherNoCelular
      expandido={imprimir}
      rotulos={{ vazioDescricao: "O gráfico aparece com a primeira resposta a esta pergunta." }}
    >
      <GraficoDaPesquisa g={c.grafico} rotulo={c.titulo} semNumero={!!r?.nota} destaque={r && r.icone === "trofeu" ? r.apoio : undefined} />
    </CardDeResultado>
  );
}
/** Cards de um tema: os normais lado a lado (mesma altura); um card largo ocupa a linha inteira, na ordem das perguntas. */
export function GradeDePerguntas({ cards, imprimir }: { cards: ModeloDoCard[]; imprimir?: boolean }) {
  const blocos: ModeloDoCard[][] = [];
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
