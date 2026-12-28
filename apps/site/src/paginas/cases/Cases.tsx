// Página de cases (/cases/), na arquitetura das outras páginas do site (cabeçalho fixo, cabeçalho de seção centralizado,
// BotaoSubir e rodapé), com o hero na estrutura do da home: duas colunas (apresentação e números à esquerda;
// diversidade à direita) e o princípio; a alça "Explorar cases" no painel arredondado, como a "Saiba mais" da home no ar.
// Ordem de leitura: identificação, posicionamento, atuação, manifesto, provas de senioridade, competências, filtros,
// Evup em destaque e outros cases. Peças do DS: CascaDoSite, SurgirAoRolar, EtiquetaComMarcador, Heading,
// Citacao (convite), Card (números), ChipFiltravel (filtros, aria-pressed),
// Card de publicação adaptado (CardDeCase), GradeDeCards, EstadoVazio, Button, BotaoSubir.
// Dados separados em ./dados (abertura.ts, cases.ts reais, cases-exemplo.ts simulação).
import { useState } from "react";
import { ArrowDown, BriefcaseBusiness, ChartColumn, ChevronDown, Layers, Route, Scale, SearchX } from "lucide-react";
import { CartaoFlutuante } from "@/components/ui/cartao-flutuante";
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

// Ícones dos números (lucide, mesmo tamanho), na ordem da faixa.
const ICONES_DOS_NUMEROS = [BriefcaseBusiness, ChartColumn];

export function Cases({ cases = CASES }: { cases?: typeof CASES }) {
  const [filtro, setFiltro] = useState<TagDeCase | null>(null);
  const { destaque, outros, total } = separarCases(cases, filtro);
  const opcoes: { valor: TagDeCase | null; rotulo: string }[] = [{ valor: null, rotulo: "Todos" }, ...FILTROS.map((f) => ({ valor: f, rotulo: f }))];

  return (
    <CascaDoSite atual="cases" posicaoDoCabecalho="fixed" rodape="claro" flutuantes={<BotaoSubir />}>
      <main id="conteudo" className="bg-card">
        {/* Abertura com a estrutura do hero de /experience-intelligence-3/: texto em 7 colunas à esquerda, foto da Dani
            em 5 colunas à direita, apoiada embaixo e entrando por trás da superfície branca que guarda o resto da página. */}
        {/* Hero no modelo da home que está no ar (painel arredondado e alça na base; classes .cases-* em styles/site.css),
            com a diagramação enviada pela dona do produto: texto e botão à esquerda, a foto com três cartões flutuantes à
            direita e, embaixo, a faixa com os números, o princípio e as áreas. */}
        <section aria-labelledby="cases-titulo" className="cases-hero px-4 pb-16 pt-28 sm:px-6 lg:px-10 lg:pb-24 lg:pt-28">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 lg:gap-0">
            <div className="grid items-center gap-10 lg:grid-cols-[4fr_6fr] lg:gap-8">
              <SurgirAoRolar escalonar className="flex flex-col items-start gap-6 lg:pb-16">
                <EtiquetaComMarcador>{ABERTURA.etiqueta}</EtiquetaComMarcador>
                <Heading level={1} id="cases-titulo" size="hero" className="text-balance">
                  {`${ABERTURA.titulo} **${ABERTURA.destaque}**`}
                </Heading>
                <p className="max-w-xl text-body leading-relaxed text-muted-foreground sm:text-body-lg">{ABERTURA.apoio}</p>
                <Button asChild size="lg">
                  <a href="#cases"><ArrowDown aria-hidden="true" />{ABERTURA.acao}</a>
                </Button>
              </SurgirAoRolar>
              <div className="relative lg:self-end">
                <img
                  src={ABERTURA.imagem.src}
                  width={ABERTURA.imagem.largura}
                  height={ABERTURA.imagem.altura}
                  alt={ABERTURA.imagem.alt}
                  {...{ fetchpriority: "high" }}
                  className="h-auto w-full select-none object-contain"
                />
                <CartaoFlutuante icone={<ChartColumn />} titulo={ABERTURA.cartoes[0]} className="absolute left-0 top-0 max-sm:hidden lg:-top-8 lg:left-4" />
                <CartaoFlutuante icone={<Route />} titulo={ABERTURA.cartoes[1]} atraso={0.3} className="absolute right-0 top-0 max-sm:hidden lg:-top-16" />
                <CartaoFlutuante icone={<Layers />} titulo={ABERTURA.cartoes[2]} atraso={0.6} className="absolute right-0 top-1/4 max-sm:hidden lg:-right-2" />
              </div>
            </div>

            <Card className="gap-6 bg-card/80 p-6 backdrop-blur-md sm:px-10">
              <ul aria-label="Números e princípio" className="grid gap-6 md:grid-cols-3 md:items-center">
                {ABERTURA.numeros.map((n, i) => {
                  const Icone = ICONES_DOS_NUMEROS[i];
                  return (
                    <li key={n.valor} className="flex items-start gap-4">
                      <Icone aria-hidden="true" className="mt-1 size-6 shrink-0 text-primary" />
                      <span className="flex flex-col gap-1">
                        <strong className="text-h4 font-bold leading-tight text-foreground">{n.valor}</strong>
                        <span className="text-body-sm text-muted-foreground">{n.rotulo}</span>
                      </span>
                    </li>
                  );
                })}
                <li className="flex items-center gap-4">
                  <Scale aria-hidden="true" className="size-6 shrink-0 text-primary" />
                  <span className="text-body text-foreground">{ABERTURA.principio}</span>
                </li>
              </ul>
              <ul aria-label="Áreas de atuação" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-body-sm text-muted-foreground md:gap-x-4">
                {ABERTURA.areas.map((area, i) => (
                  <li key={area} className="flex items-center gap-4">
                    {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-muted-foreground max-md:hidden" />}
                    {area}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
          <a href="#cases" className="cases-alca">
            {ABERTURA.alca}
            <ChevronDown aria-hidden="true" className="size-4" />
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
