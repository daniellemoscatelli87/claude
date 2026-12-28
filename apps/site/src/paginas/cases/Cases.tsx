// Página de cases (/cases/), na mesma arquitetura das outras páginas do site: cabeçalho fixo, hero no formato do da
// página DM | Experience Intelligence (gradiente animado do DS), cabeçalho de seção centralizado, BotaoSubir e rodapé.
// Ordem de leitura: identificação, posicionamento, atuação, manifesto, provas de senioridade, competências, filtros,
// Evup em destaque e outros cases. Peças do DS: CascaDoSite, SurgirAoRolar, EtiquetaComMarcador, Heading,
// Citacao (manifesto), Card e IconeComBase (provas), EtiquetaDeTema (competências), ChipFiltravel (filtros, aria-pressed),
// Card de publicação adaptado (CardDeCase), GradeDeCards, EstadoVazio, Button, LinkSaibaMais, BotaoSubir.
// Dados separados em ./dados (abertura.ts, cases.ts reais, cases-exemplo.ts simulação).
import { useState } from "react";
import { BriefcaseBusiness, Scale, SearchX } from "lucide-react";
import { BotaoSubir } from "@/components/ui/botao-subir";
import { Button } from "@/components/ui/button";
import { ChipFiltravel } from "@/components/ui/chip-filtravel";
import { Citacao } from "@/components/ui/citacao";
import { EstadoVazio } from "@/components/ui/estado-vazio";
import { EtiquetaComMarcador, EtiquetaDeTema, GrupoDeEtiquetasDeTema } from "@/components/ui/etiqueta";
import { GradeDeCards } from "@/components/ui/grade-de-cards";
import { Heading } from "@/components/ui/heading";
import { LinkSaibaMais } from "@/components/ui/link-saiba-mais";
import { IconeComBase } from "@/components/ui/painel-dados";
import { Card } from "@/components/ui/card";
import { SurgirAoRolar } from "@/components/ui/surgir-ao-rolar";
import { CabecalhoDeSecao } from "@/compartilhado/site/CabecalhoDeSecao";
import { CascaDoSite } from "@/compartilhado/site/CascaDoSite";
import { CardDeCase } from "./CardDeCase";
import { CASES, FILTROS, separarCases, type TagDeCase } from "./dados";
import { ABERTURA } from "./dados/abertura";

export function Cases({ cases = CASES }: { cases?: typeof CASES }) {
  const [filtro, setFiltro] = useState<TagDeCase | null>(null);
  const { destaque, outros, total } = separarCases(cases, filtro);
  const opcoes: { valor: TagDeCase | null; rotulo: string }[] = [{ valor: null, rotulo: "Todos" }, ...FILTROS.map((f) => ({ valor: f, rotulo: f }))];

  return (
    <CascaDoSite atual="cases" posicaoDoCabecalho="fixed" rodape="claro" flutuantes={<BotaoSubir />}>
      <main id="conteudo" className="bg-card">
        {/* Abertura no formato do hero da página DM | Experience Intelligence: gradiente animado do DS ao fundo, texto à
            esquerda e, à direita, um card grande (manifesto e competências) com dois cards sobrepostos (as provas). */}
        <section aria-labelledby="cases-titulo" className="relative isolate overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:flex lg:min-h-svh lg:items-center lg:px-10 lg:pb-20 lg:pt-32">
          <div aria-hidden="true" className="cases-fundo-hero"><span /><span /><span /><span /></div>
          <div className="relative z-[1] mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[4fr_5fr] lg:gap-14">
            <SurgirAoRolar escalonar className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center lg:mx-0 lg:items-start lg:text-left">
              <EtiquetaComMarcador>{ABERTURA.etiqueta}</EtiquetaComMarcador>
              <Heading level={1} id="cases-titulo" size="hero" className="text-balance">
                {/* destaque na cor da marca, como no título do hero do Experience Intelligence (a copy não muda) */}
                {ABERTURA.titulo.replace(/(\S+)\.$/, "**$1**.")}
              </Heading>
              <p className="max-w-xl text-body leading-relaxed text-muted-foreground sm:text-body-lg">{ABERTURA.apoio}</p>
              <LinkSaibaMais href="#cases" direcao="direita" className="mt-2" />
            </SurgirAoRolar>

            <SurgirAoRolar className="relative mx-auto w-full max-w-2xl lg:py-16">
              <Card className="gap-8 p-6 sm:p-10 lg:py-14">
                <Citacao className="text-left [&_blockquote]:text-h4 [&_blockquote]:font-semibold [&_blockquote]:leading-snug">{ABERTURA.manifesto}</Citacao>
                <ul aria-label="Senioridade e princípio de trabalho" className="grid gap-4 sm:grid-cols-2 lg:absolute lg:inset-0 lg:block">
                  {[
                    { icone: <BriefcaseBusiness />, texto: ABERTURA.senioridade, lugar: "lg:absolute lg:right-0 lg:top-0 lg:w-80" },
                    { icone: <Scale />, texto: ABERTURA.principio, lugar: "lg:absolute lg:-left-8 lg:bottom-0 lg:w-80" },
                  ].map((p) => (
                    <li key={p.texto} className={p.lugar}>
                      <Card className="flex-row items-center gap-3 bg-card/90 px-4 py-3 backdrop-blur-md">
                        <IconeComBase tom="informativo" tamanho="md">{p.icone}</IconeComBase>
                        <p className="text-left text-body-sm font-semibold text-foreground">{p.texto}</p>
                      </Card>
                    </li>
                  ))}
                </ul>
                <GrupoDeEtiquetasDeTema aria-label="Competências principais">
                  {ABERTURA.competencias.map((c) => <EtiquetaDeTema key={c}>{c}</EtiquetaDeTema>)}
                </GrupoDeEtiquetasDeTema>
              </Card>
            </SurgirAoRolar>
          </div>
        </section>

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
      </main>
    </CascaDoSite>
  );
}
