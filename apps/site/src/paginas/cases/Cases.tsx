// Página de cases (/cases/), na mesma arquitetura das outras páginas do site: cabeçalho fixo sobre o hero claro com
// LuzesDifusas e LinkSaibaMais, seções alternando fundo, cabeçalho de seção centralizado, BotaoSubir e rodapé claro.
// Ordem de leitura: identificação, posicionamento, atuação, manifesto, provas de senioridade, competências, filtros,
// Evup em destaque e outros cases. Peças do DS: CascaDoSite, LuzesDifusas, SurgirAoRolar, EtiquetaComMarcador, Heading,
// Citacao (manifesto), PilulaDeDestaque (provas), EtiquetaDeTema (competências), ChipFiltravel (filtros, aria-pressed),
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
import { LuzesDifusas } from "@/components/ui/luzes-difusas";
import { GrupoDePilulasDeDestaque, PilulaDeDestaque } from "@/components/ui/pilula-de-destaque";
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
        {/* Abertura: identificação, posicionamento, atuação, manifesto, provas e competências */}
        <section aria-labelledby="cases-titulo" className="relative overflow-hidden bg-background px-4 pb-8 pt-28 sm:px-6 lg:px-8 lg:pt-32">
          <LuzesDifusas variante="hero" dissolver />
          <div className="relative z-[1] mx-auto grid max-w-6xl items-end gap-10 lg:grid-cols-2 lg:gap-16">
            <SurgirAoRolar escalonar className="flex flex-col items-start gap-6">
              <EtiquetaComMarcador>{ABERTURA.etiqueta}</EtiquetaComMarcador>
              <Heading level={1} id="cases-titulo" size="hero">{ABERTURA.titulo}</Heading>
              <p className="max-w-xl text-body leading-relaxed text-muted-foreground sm:text-body-lg">{ABERTURA.apoio}</p>
            </SurgirAoRolar>
            <SurgirAoRolar escalonar className="flex flex-col items-start gap-6">
              <Citacao>{ABERTURA.manifesto}</Citacao>
              <GrupoDePilulasDeDestaque alinhamento="inicio" aria-label="Senioridade e princípio de trabalho">
                <PilulaDeDestaque icone={BriefcaseBusiness}>{ABERTURA.senioridade}</PilulaDeDestaque>
                <PilulaDeDestaque icone={Scale}>{ABERTURA.principio}</PilulaDeDestaque>
              </GrupoDePilulasDeDestaque>
              <GrupoDeEtiquetasDeTema aria-label="Competências principais">
                {ABERTURA.competencias.map((c) => <EtiquetaDeTema key={c}>{c}</EtiquetaDeTema>)}
              </GrupoDeEtiquetasDeTema>
            </SurgirAoRolar>
          </div>
          <div className="relative z-[1] mt-10 flex justify-center">
            <LinkSaibaMais href="#cases" />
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
