// Página de cases (/cases/), na arquitetura das outras páginas do site (cabeçalho fixo, cabeçalho de seção centralizado,
// BotaoSubir e rodapé), com o hero na estrutura do da home: duas colunas (apresentação e números à esquerda;
// diversidade à direita) e o princípio; a alça "Explorar cases" no painel arredondado, como a "Saiba mais" da home no ar.
// Ordem de leitura: identificação, posicionamento, atuação, manifesto, provas de senioridade, competências, filtros,
// Evup em destaque e outros cases. Peças do DS: CascaDoSite, SurgirAoRolar, EtiquetaComMarcador, Heading,
// Citacao (convite), Card (números), ChipFiltravel (filtros, aria-pressed),
// Card de publicação adaptado (CardDeCase), GradeDeCards, EstadoVazio, Button, BotaoSubir.
// Dados separados em ./dados (abertura.ts, cases.ts reais, cases-exemplo.ts simulação).
import { useState } from "react";
import { ArrowDown, BrainCog, BriefcaseBusiness, Building2, Component, Layers, Lightbulb, MessagesSquare, Scale, Search, SearchX, ShoppingCart, Workflow } from "lucide-react";
import { Card } from "@/components/ui/card";
import { BotaoSubir } from "@/components/ui/botao-subir";
import { Button } from "@/components/ui/button";
import { ChipFiltravel } from "@/components/ui/chip-filtravel";
import { Citacao } from "@/components/ui/citacao";
import { EstadoVazio } from "@/components/ui/estado-vazio";
import { EtiquetaComMarcador, EtiquetaDeTema, GrupoDeEtiquetasDeTema } from "@/components/ui/etiqueta";
import { GradeDeCards } from "@/components/ui/grade-de-cards";
import { Heading } from "@/components/ui/heading";
import { SurgirAoRolar } from "@/components/ui/surgir-ao-rolar";
import { CabecalhoDeSecao } from "@/compartilhado/site/CabecalhoDeSecao";
import { CascaDoSite } from "@/compartilhado/site/CascaDoSite";
import { CardDeCase } from "./CardDeCase";
import { CASES, FILTROS, separarCases, type TagDeCase } from "./dados";
import { ABERTURA } from "./dados/abertura";

// Um ícone por item de "Diversidade de projetos e soluções", na mesma ordem da lista (todos lucide, mesmo tamanho).
// Palavra com hífen ("e-commerce") não quebra no meio da linha.
const semQuebraNoHifen = (texto: string) =>
  texto.split(/(\S+-\S+)/).map((parte, i) => (parte.includes("-") ? <span key={i} className="whitespace-nowrap">{parte}</span> : parte));

const ICONES_DOS_NUMEROS = [BriefcaseBusiness, Building2];
const ICONES_DA_DIVERSIDADE = [Layers, ShoppingCart, MessagesSquare, BrainCog, Component, Search, Workflow, Lightbulb];

export function Cases({ cases = CASES }: { cases?: typeof CASES }) {
  const [filtro, setFiltro] = useState<TagDeCase | null>(null);
  const { destaque, outros, total } = separarCases(cases, filtro);
  const opcoes: { valor: TagDeCase | null; rotulo: string }[] = [{ valor: null, rotulo: "Todos" }, ...FILTROS.map((f) => ({ valor: f, rotulo: f }))];

  return (
    <CascaDoSite atual="cases" posicaoDoCabecalho="fixed" rodape="claro" flutuantes={<BotaoSubir />}>
      <main id="conteudo" className="bg-card">
        {/* Abertura com a estrutura do hero de /experience-intelligence-3/: texto em 7 colunas à esquerda, foto da Dani
            em 5 colunas à direita, apoiada embaixo e entrando por trás da superfície branca que guarda o resto da página. */}
        {/* Hero no modelo da home que está no ar: painel arredondado (computador) com a alça "Explorar cases" no centro
            da base; no celular, a folha branca sobe por cima do hero (classes .cases-* em styles/site.css). */}
        <section aria-labelledby="cases-titulo" className="cases-hero px-4 pb-16 pt-28 sm:px-6 lg:px-10 lg:pt-32">
          <div className="mx-auto w-full max-w-7xl">
          <div className="grid items-stretch gap-10 xl:grid-cols-2 xl:gap-x-14">
            <SurgirAoRolar escalonar className="flex flex-col items-start gap-6">
              <EtiquetaComMarcador>{ABERTURA.etiqueta}</EtiquetaComMarcador>
              <Heading level={1} id="cases-titulo" size="hero" className="text-balance">
                {`${ABERTURA.titulo} **${ABERTURA.destaque}**`}
              </Heading>
              <p className="max-w-xl text-body leading-relaxed text-muted-foreground sm:text-body-lg">{ABERTURA.apoio}</p>
              <Citacao className="max-w-xl">{ABERTURA.convite}</Citacao>
              <ul aria-label="Números" className="grid w-full gap-4 sm:grid-cols-2">
                {ABERTURA.numeros.map((n, i) => {
                  const Icone = ICONES_DOS_NUMEROS[i];
                  return (
                    <li key={n.valor}>
                      <Card className="h-full flex-row items-start gap-4 p-4">
                        <Icone aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                        <div className="flex flex-col gap-1">
                          <p className="text-h4 font-bold leading-tight text-foreground">{n.valor}</p>
                          <p className="text-body-sm text-muted-foreground">{n.rotulo}</p>
                        </div>
                      </Card>
                    </li>
                  );
                })}
              </ul>
            </SurgirAoRolar>
            <SurgirAoRolar className="flex">
              <Card className="w-full gap-6 p-6 sm:p-8">
                <Heading level={2} size="card">{ABERTURA.tituloDaDiversidade}</Heading>
                <ul className="grid flex-1 content-between gap-x-8 gap-y-6 sm:grid-cols-2">
                  {ABERTURA.diversidade.map((texto, i) => {
                    const Icone = ICONES_DA_DIVERSIDADE[i];
                    return (
                      <li key={texto} className="flex items-start gap-3 text-body text-foreground">
                        <Icone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                        <span>{semQuebraNoHifen(texto)}</span>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </SurgirAoRolar>
          </div>
          <p className="mt-10 flex items-start justify-center gap-3 text-center text-body font-semibold text-foreground">
            <Scale aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
            {ABERTURA.principio}
          </p>
          </div>
          <a href="#cases" className="cases-alca">
            {ABERTURA.acao}
            <span className="cases-alca__seta" aria-hidden="true"><ArrowDown /></span>
          </a>
        </section>

        <div className="cases-folha">
        {/* Filtros e case em destaque */}
        <section id="cases" aria-label="Cases" className="scroll-mt-20 px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-8">
            <div role="group" aria-label="Filtrar cases por competência" className="flex flex-wrap items-center justify-center gap-2">
              {opcoes.map((o) => (
                <ChipFiltravel key={o.rotulo} ativo={filtro === o.valor} onAtivoChange={() => setFiltro(o.valor)}>
                  {o.rotulo}
                </ChipFiltravel>
              ))}
            </div>
            <p role="status" className="sr-only">{total === 1 ? "1 case" : `${total} cases`}</p>

            {total === 0 && (
              <EstadoVazio
                icone={<SearchX />}
                titulo="Nenhum case com esta competência por enquanto."
                acoes={<Button variant="secondary" onClick={() => setFiltro(null)}>Ver todos</Button>}
              />
            )}

            {destaque && <CardDeCase key={destaque.slug} caso={destaque} emDestaque />}
          </div>
        </section>

        {/* Outros cases */}
        {outros.length > 0 && (
          <section aria-labelledby="outros-cases" className="px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-10">
              <CabecalhoDeSecao id="outros-cases" titulo="Outros cases">
                <p className="text-body leading-relaxed text-muted-foreground sm:text-body-lg">A mesma estrutura, adaptada à natureza de cada projeto.</p>
              </CabecalhoDeSecao>
              <GradeDeCards colunas={{ base: 1, md: 2 }}>
                {outros.map((c) => <CardDeCase key={c.slug} caso={c} />)}
              </GradeDeCards>
            </div>
          </section>
        )}
        <div aria-hidden="true" className="h-16 sm:h-24" />
        </div>
      </main>
    </CascaDoSite>
  );
}
