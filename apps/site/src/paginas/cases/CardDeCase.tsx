// Card de case: o Card de publicação do DS (classes .ds-card-publicacao e .ds-acoes-do-card do theme.css, bloco
// "@ds-css-puro:cards-acao") com os campos de um case. Sem imagem nem composição, o corpo ocupa o card (regra do DS).
// EtiquetaDeTema para as tags (metadados, não links) e ChipDeEstado para o estado ("Exemplo de layout", "Em preparação").
// Só o case publicado tem link ("Ver case completo"), que cobre o card todo; o exemplo e o em preparação não têm.
import { Clock, LayoutTemplate } from "lucide-react";
import { ChipDeEstado } from "@/components/ui/chip-de-estado";
import { EtiquetaDeTema, GrupoDeEtiquetasDeTema } from "@/components/ui/etiqueta";
import { cn } from "@/components/ui/utils";
import type { Case } from "./dados";
import { VisualDoCase, temVisual } from "./Visuais";

const SETA = (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export function CardDeCase({ caso, emDestaque = false }: { caso: Case; emDestaque?: boolean }) {
  const H = emDestaque ? "h2" : "h3";
  const temLink = caso.estado === "publicado";
  const dados = [
    { rotulo: "Meu papel", valor: caso.meuPapel },
    caso.periodo ? { rotulo: "Período", valor: caso.periodo } : null,
  ].filter((d): d is { rotulo: string; valor: string } => d !== null);

  return (
    <div
      data-slot="card-de-case"
      data-estado={caso.estado}
      data-exemplo={caso.isMock ? "sim" : undefined}
      className={cn("ds-card-publicacao", emDestaque ? "ds-card-publicacao--destaque" : "ds-card-publicacao--vertical", "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-[var(--duration-slow)]")}
    >
      <article
        className={cn(
          "ds-card-publicacao__cartao",
          emDestaque && "@3xl/card-publicacao:grid-cols-[13fr_12fr]",
          // sem link, o card não reage ao mouse como se fosse clicável
          !temLink && "hover:border-border",
        )}
        aria-labelledby={`case-${caso.slug}`}
      >
        {temVisual(caso) && (
          <div className={cn("ds-card-publicacao__midia", emDestaque && "aspect-auto")}>
            <VisualDoCase caso={caso} />
          </div>
        )}

        <div className={cn("ds-card-publicacao__corpo", emDestaque && "@3xl/card-publicacao:p-10")}>
          {caso.isMock && (
            <ChipDeEstado tom="neutro" icone={<LayoutTemplate />} className="mb-4 self-start">Exemplo de layout</ChipDeEstado>
          )}
          <p className="ds-card-publicacao__meta">
            <span className="ds-card-publicacao__categoria">{caso.cliente}</span>
            {caso.contextoDoCliente && <span aria-hidden="true">·</span>}
            {caso.contextoDoCliente && <span>{caso.contextoDoCliente}</span>}
          </p>

          <H id={`case-${caso.slug}`} className={cn("ds-card-publicacao__titulo", !temLink && "[.ds-card-publicacao__cartao:hover_&]:text-foreground")}>
            {caso.titulo}
          </H>

          <p className={cn("ds-card-publicacao__resumo line-clamp-none", emDestaque && "text-body")}>{caso.descricao}</p>

          <dl className={cn("mt-6 grid gap-4", dados.length > 1 && "grid-cols-2")}>
            {dados.map((d) => (
              <div key={d.rotulo} className="min-w-0">
                <dt className="text-label font-semibold uppercase tracking-wider text-muted-foreground">{d.rotulo}</dt>
                <dd className="m-0 mt-1 text-body-sm font-medium text-foreground">{d.valor}</dd>
              </div>
            ))}
            {caso.resultado && (
              <div className={cn("min-w-0", dados.length > 1 && "col-span-2")}>
                <dt className="text-label font-semibold uppercase tracking-wider text-muted-foreground">Resultado</dt>
                <dd className={cn("m-0 mt-1 font-bold text-foreground", emDestaque ? "text-h4 leading-snug" : "text-body")}>{caso.resultado}</dd>
                {caso.contextoDoResultado && <dd className="m-0 mt-1 text-body-sm text-muted-foreground">{caso.contextoDoResultado}</dd>}
              </div>
            )}
          </dl>

          <GrupoDeEtiquetasDeTema aria-label="Temas" className="mt-6">
            {caso.tags.map((t) => (
              <EtiquetaDeTema key={t}>{t}</EtiquetaDeTema>
            ))}
          </GrupoDeEtiquetasDeTema>

          {caso.estado === "publicado" && (
            <div className="ds-acoes-do-card ds-card-publicacao__rodape">
              <a className="ds-card-publicacao__link ds-card-publicacao__acao" href={caso.rota}>
                Ver case completo<span className="ds-card-publicacao__so-leitor">: {caso.cliente}</span> {SETA}
              </a>
            </div>
          )}
          {caso.estado === "em-preparacao" && (
            <div className="ds-acoes-do-card ds-card-publicacao__rodape">
              <ChipDeEstado tom="aviso" icone={<Clock />}>Em preparação</ChipDeEstado>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
