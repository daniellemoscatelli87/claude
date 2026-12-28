// Visuais dos cards de case, em HTML/CSS/SVG com os tokens Graphite e Crimson do DS (nenhuma imagem de cliente).
// Uma imagem real e autorizada (case.imagem) entra no lugar da composição sem refazer o card.
import type { Case } from "./dados";

/** Losangos de fundo (decorativos). */
function Losangos({ className, variacao = 0 }: { className?: string; variacao?: number }) {
  const conjuntos = [
    [[78, 18, 26], [92, 70, 14], [12, 82, 18], [40, 4, 8]],
    [[16, 20, 22], [70, 76, 26], [94, 12, 10], [44, 92, 8]],
    [[88, 40, 30], [8, 14, 12], [30, 86, 20], [60, 8, 8]],
  ][variacao % 3];
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" fill="none">
      {conjuntos.map(([x, y, r], i) => (
        <path key={i} d={`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`} stroke="currentColor" strokeWidth={0.4} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

const ETAPAS_EVUP = [
  { titulo: "Investigar", texto: "Evidências antes das soluções", lugar: "col-start-1 row-start-1" },
  { titulo: "Priorizar", texto: "Critérios comuns para decidir", lugar: "col-start-2 row-start-1" },
  { titulo: "Desenvolver", texto: "Método aplicado ao produto", lugar: "col-start-2 row-start-2" },
  { titulo: "Aprender", texto: "Qualidade avaliada continuamente", lugar: "col-start-1 row-start-2" },
];

/** Composição editorial do case Evup: painel Graphite escuro, losangos ao fundo e quatro etapas ligadas em ciclo. */
function ComposicaoEvup() {
  return (
    <div className="dark relative flex h-full min-h-full items-center bg-graphite-950 p-6 sm:p-8">
      <Losangos className="pointer-events-none absolute inset-0 size-full text-graphite-700" />
      <div className="relative mx-auto w-full max-w-lg">
        {/* o ciclo que liga as quatro etapas, passando pelo centro de cada uma */}
        <span aria-hidden="true" className="absolute inset-x-1/4 inset-y-1/4 rounded-lg border border-dashed border-crimson-500/60" />
        <ol className="relative grid grid-cols-2 grid-rows-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8">
          {ETAPAS_EVUP.map((e) => (
            <li key={e.titulo} className={`${e.lugar} flex flex-col gap-1 rounded-lg border border-graphite-700 bg-graphite-900 p-3 sm:p-5`}>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-crimson-500" />
                <span className="text-body-sm font-bold text-white sm:text-body">{e.titulo}</span>
              </span>
              <span className="text-label leading-snug text-graphite-300 sm:text-body-sm">{e.texto}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Composição geométrica dos cards de exemplo: só losangos, com um acento Crimson. Decorativa. */
function ComposicaoGeometrica({ variacao }: { variacao: number }) {
  const acento = ["left-[22%] top-[38%]", "left-[64%] top-[30%]", "left-[42%] top-[56%]"][variacao % 3];
  return (
    <div aria-hidden="true" className="relative size-full bg-muted">
      <Losangos variacao={variacao} className="absolute inset-0 size-full text-graphite-300 dark:text-graphite-600" />
      <span className={`absolute ${acento} size-3 rotate-45 bg-crimson-500`} />
    </div>
  );
}

const variacaoDe = (slug: string) => [...slug].reduce((s, c) => s + c.charCodeAt(0), 0);

/** O visual do card: a imagem real, se houver; senão, a composição do case. */
export function VisualDoCase({ caso }: { caso: Case }) {
  if (caso.imagem) {
    return (
      <figure className="m-0 size-full">
        <img className="ds-card-publicacao__foto" src={caso.imagem.src} alt={caso.imagem.alt} loading="lazy" />
        {caso.imagem.legenda && (
          <figcaption className="absolute inset-x-0 bottom-0 bg-graphite-950/70 px-4 py-2 text-label text-white">{caso.imagem.legenda}</figcaption>
        )}
      </figure>
    );
  }
  if (caso.composicao === "evup") return <ComposicaoEvup />;
  return <ComposicaoGeometrica variacao={variacaoDe(caso.slug)} />;
}
