// Página de cases (/cases/): abertura editorial, filtros, case em destaque e "Outros cases".
// Peças do DS: CascaDoSite (cabeçalho, rodapé e flutuantes do site), EtiquetaComMarcador (abertura), Heading,
// ChipFiltravel (filtros, aria-pressed), Card de publicação adaptado (CardDeCase), GradeDeCards, EstadoVazio, Button,
// SurgirAoRolar. Os dados ficam em ./dados (reais em cases.ts, simulação em cases-exemplo.ts).
import { useState } from "react";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChipFiltravel } from "@/components/ui/chip-filtravel";
import { EstadoVazio } from "@/components/ui/estado-vazio";
import { EtiquetaComMarcador } from "@/components/ui/etiqueta";
import { GradeDeCards } from "@/components/ui/grade-de-cards";
import { Heading } from "@/components/ui/heading";
import { SurgirAoRolar } from "@/components/ui/surgir-ao-rolar";
import { CascaDoSite } from "@/compartilhado/site/CascaDoSite";
import { CardDeCase } from "./CardDeCase";
import { CASES, FILTROS, separarCases, type TagDeCase } from "./dados";

export function Cases({ cases = CASES }: { cases?: typeof CASES }) {
  const [filtro, setFiltro] = useState<TagDeCase | null>(null);
  const { destaque, outros, total } = separarCases(cases, filtro);
  const opcoes: { valor: TagDeCase | null; rotulo: string }[] = [{ valor: null, rotulo: "Todos" }, ...FILTROS.map((f) => ({ valor: f, rotulo: f }))];

  return (
    <CascaDoSite atual="cases" rodape="claro">
      <main id="conteudo" className="px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-24">
        <div className="mx-auto flex max-w-6xl flex-col">
          <SurgirAoRolar as="header" escalonar className="flex max-w-3xl flex-col items-start gap-6">
            <EtiquetaComMarcador>Cases</EtiquetaComMarcador>
            <Heading level={1} size="hero">Decisões que geram valor.</Heading>
            <p className="max-w-2xl text-body leading-relaxed text-muted-foreground sm:text-body-lg">
              Projetos em que estratégia, experiência e negócio se encontram. Cada case mostra o desafio, as decisões que tomei e o valor que minha atuação gerou.
            </p>
          </SurgirAoRolar>

          <div role="group" aria-label="Filtrar cases por tema" className="mt-10 flex flex-wrap items-center gap-2 sm:mt-12">
            {opcoes.map((o) => (
              <ChipFiltravel key={o.rotulo} ativo={filtro === o.valor} onAtivoChange={() => setFiltro(o.valor)}>
                {o.rotulo}
              </ChipFiltravel>
            ))}
          </div>
          <p role="status" className="ds-card-publicacao__so-leitor">
            {total === 1 ? "1 case" : `${total} cases`}
          </p>

          {total === 0 && (
            <EstadoVazio
              className="mt-10"
              icone={<SearchX />}
              titulo="Nenhum case com este tema por enquanto."
              acoes={<Button variant="secondary" onClick={() => setFiltro(null)}>Ver todos</Button>}
            />
          )}

          {destaque && (
            <section aria-label="Case em destaque" className="mt-8 sm:mt-10">
              <CardDeCase key={destaque.slug} caso={destaque} emDestaque />
            </section>
          )}

          {outros.length > 0 && (
            <section aria-labelledby="outros-cases" className={`flex flex-col gap-8 ${destaque ? "mt-16 sm:mt-24" : "mt-8 sm:mt-10"}`}>
              <header className="flex max-w-2xl flex-col gap-3">
                <Heading level={2} id="outros-cases" size="section" className="sm:text-h2">Outros cases</Heading>
                <p className="text-body leading-relaxed text-muted-foreground">A mesma estrutura, adaptada à natureza de cada projeto.</p>
              </header>
              <GradeDeCards colunas={{ base: 1, md: 2 }}>
                {outros.map((c) => (
                  <CardDeCase key={c.slug} caso={c} />
                ))}
              </GradeDeCards>
            </section>
          )}
        </div>
      </main>
    </CascaDoSite>
  );
}
