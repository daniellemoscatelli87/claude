// Visual do card de case: composição própria em HTML/CSS/SVG com os tokens Graphite e Crimson do DS (nenhuma imagem de cliente).
// Uma imagem real e autorizada (case.imagem) entra no lugar da composição sem refazer o card.
import type { Case } from "./dados";

/** Losangos de fundo (decorativos). */
function Losangos({ className }: { className?: string }) {
  const conjuntos = [[78, 18, 26], [92, 70, 14], [12, 82, 18], [40, 4, 8]];
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" fill="none">
      {conjuntos.map(([x, y, r], i) => (
        <path key={i} d={`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`} stroke="currentColor" strokeWidth={0.4} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

/**
 * Composição do case Evup, sem texto (decorativa: o card já diz tudo). Lê-se da esquerda para a direita: muitos
 * pontos soltos (investigação), poucos caminhos escolhidos (priorização) e um ponto em Crimson (decisão), num sistema.
 */
const ENTRADAS = [42, 84, 126, 174, 216, 258];
const MEIO = [96, 150, 204];
const DECISAO = 150;
const losango = (x: number, y: number, r: number) => `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`;

function ComposicaoEvup() {
  return (
    <div aria-hidden="true" className="relative flex h-full min-h-56 items-center justify-center bg-graphite-950 p-6 sm:min-h-72 sm:p-10">
      <Losangos className="pointer-events-none absolute inset-0 size-full text-graphite-800" />
      <svg viewBox="0 0 400 300" className="relative h-auto w-full max-w-md" fill="none" focusable="false">
        {ENTRADAS.map((y, i) => MEIO.filter((_, j) => Math.abs(i / 2 - j) <= 1).map((m) => (
          <path key={`${y}-${m}`} d={`M72 ${y}C140 ${y} 132 ${m} 200 ${m}`} className="stroke-graphite-700" strokeWidth={1} />
        )))}
        {MEIO.map((m) => (
          <path key={m} d={`M200 ${m}C268 ${m} 262 ${DECISAO} 326 ${DECISAO}`} className="stroke-crimson-500" strokeOpacity={0.7} strokeWidth={1.5} />
        ))}
        {ENTRADAS.map((y) => <path key={y} d={losango(64, y, 7)} className="fill-graphite-950 stroke-graphite-500" strokeWidth={1.5} />)}
        {MEIO.map((m) => <path key={m} d={losango(200, m, 10)} className="fill-graphite-900 stroke-graphite-300" strokeWidth={1.5} />)}
        <path d={losango(338, DECISAO, 22)} className="stroke-crimson-500" strokeOpacity={0.4} strokeWidth={1} />
        <path d={losango(338, DECISAO, 13)} className="fill-crimson-500" />
      </svg>
    </div>
  );
}

/** O card tem visual? (imagem real ou composição própria) */
export const temVisual = (caso: Case) => Boolean(caso.imagem || caso.composicao);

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
  return null;
}
