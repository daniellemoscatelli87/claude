// Cartões ilustrados que flutuam em volta da foto do hero de cases (pedido da dona do produto, 28/12/2026):
// - Estratégia de produto: entre vários problemas, um escolhido, ligado ao alvo do valor que ele gera;
// - Service Design: visão sistêmica num mini blueprint (jornada da pessoa pelos canais, linha de visibilidade,
//   operação e bastidores ligados à jornada);
// - AI-Augmented Design: as cinco etapas (pesquisa, síntese, concepção, prototipação, validação) numa linha que a IA
//   percorre de ponta a ponta.
// São decorativos (aria-hidden): a página já diz o que importa em texto. Feitos só com tokens do DS (cores, raios,
// bordas, tipografia) e com o movimento do CartaoFlutuante do DS: entram subindo e flutuam devagar; com "menos
// movimento", ficam parados. Card só com borda, sem sombra parada (D-041).
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CircleCheck, Ellipsis, Frame, Lightbulb, ListTree, Search, Sparkles, Target, UserRound, Workflow } from "lucide-react";
import { cn } from "@/components/ui/utils";

function CartaoIlustrado({ icone, titulo, atraso = 0, className, children }: { icone: ReactNode; titulo: string; atraso?: number; className?: string; children: ReactNode }) {
  const reduzir = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      initial={reduzir ? false : { opacity: 0, y: 16 }}
      animate={reduzir ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -4, 0] }}
      transition={reduzir ? { duration: 0.4, delay: atraso } : { opacity: { duration: 0.4, delay: atraso }, y: { duration: 5, delay: atraso, repeat: Infinity, ease: "easeInOut" } }}
      className={cn("flex flex-col gap-3 rounded-lg border border-border bg-card/90 p-3 backdrop-blur-md", className)}
    >
      <div className="flex items-center gap-2">
        <span className="text-primary [&_svg]:size-4">{icone}</span>
        <strong className="flex-1 truncate text-label font-semibold text-foreground">{titulo}</strong>
        <Ellipsis className="size-4 text-muted-foreground" />
      </div>
      {children}
    </motion.div>
  );
}

const Linha = ({ className }: { className?: string }) => <span className={cn("block h-1 rounded-full bg-muted", className)} />;

export function CartaoEstrategia({ titulo, className }: { titulo: string; className?: string }) {
  return (
    <CartaoIlustrado icone={<Target />} titulo={titulo} className={className}>
      <svg viewBox="0 0 200 84" className="h-auto w-full" fill="none" focusable="false">
        {/* problemas possíveis: um escolhido (marca) */}
        {[8, 34, 60].map((y, i) => (
          <g key={y}>
            <rect x="2" y={y} width="72" height="18" rx="5" className={i === 1 ? "fill-primary-suave stroke-primary" : "fill-background stroke-border"} strokeWidth={1.2} />
            <rect x="10" y={y + 7} width={i === 1 ? 40 : 32} height="4" rx="2" className={i === 1 ? "fill-primary" : "fill-muted"} />
          </g>
        ))}
        {/* do problema escolhido ao valor */}
        <path d="M76 43 C104 43 104 43 128 43" className="stroke-primary" strokeWidth={1.6} strokeDasharray="4 3" />
        <path d="M124 39 L130 43 L124 47" className="stroke-primary" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="160" cy="43" r="26" className="stroke-border" strokeWidth={1.2} />
        <circle cx="160" cy="43" r="17" className="stroke-primary" strokeOpacity={0.45} strokeWidth={1.2} />
        <circle cx="160" cy="43" r="8" className="fill-primary" />
        <path d="M160 43 L182 21" className="stroke-foreground" strokeWidth={1.6} strokeLinecap="round" />
        <path d="M176 19 L184 19 L184 27" className="stroke-foreground" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </CartaoIlustrado>
  );
}

export function CartaoServiceDesign({ titulo, className }: { titulo: string; className?: string }) {
  const colunas = [44, 86, 128, 170];
  return (
    <CartaoIlustrado icone={<Workflow />} titulo={titulo} className={className}>
      <svg viewBox="0 0 190 96" className="h-auto w-full" fill="none" focusable="false">
        {/* jornada da pessoa pelos canais */}
        <circle cx="12" cy="14" r="9" className="fill-primary-suave" />
        <circle cx="12" cy="11.5" r="3" className="fill-primary" />
        <path d="M6.5 19 C7.5 15.5 16.5 15.5 17.5 19" className="stroke-primary" strokeWidth={1.6} strokeLinecap="round" />
        <path d="M24 14 H170" className="stroke-border" strokeWidth={1.2} />
        {colunas.map((x, i) => <circle key={x} cx={x} cy="14" r="5" className={i === colunas.length - 1 ? "fill-primary" : "fill-background stroke-muted-foreground"} strokeOpacity={0.5} strokeWidth={1.2} />)}
        {/* linha de visibilidade */}
        <path d="M2 34 H188" className="stroke-muted-foreground" strokeOpacity={0.5} strokeWidth={1} strokeDasharray="3 3" />
        {/* operação (pessoas e processos) e bastidores (sistemas e políticas) */}
        {colunas.map((x) => (
          <g key={x}>
            <path d={`M${x} 19 V44`} className="stroke-border" strokeWidth={1} />
            <rect x={x - 15} y="44" width="30" height="14" rx="4" className="fill-background stroke-border" strokeWidth={1.2} />
            <path d={`M${x} 58 V72`} className="stroke-border" strokeWidth={1} />
            <rect x={x - 15} y="72" width="30" height="14" rx="4" className="fill-muted" />
          </g>
        ))}
        <path d="M59 51 H71 M101 51 H113 M143 51 H155" className="stroke-primary" strokeOpacity={0.6} strokeWidth={1.2} />
      </svg>
    </CartaoIlustrado>
  );
}

const ETAPAS_COM_IA = [Search, ListTree, Lightbulb, Frame, CircleCheck];

export function CartaoIA({ titulo, className }: { titulo: string; className?: string }) {
  return (
    <CartaoIlustrado icone={<Sparkles />} titulo={titulo} className={className}>
      <div className="relative flex items-center justify-between">
        <span className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-primary/20 to-primary" />
        {ETAPAS_COM_IA.map((Icone, i) => (
          <span key={i} className={cn("relative flex size-7 items-center justify-center rounded-full border bg-card", i === ETAPAS_COM_IA.length - 1 ? "border-primary text-primary" : "border-border text-muted-foreground")}>
            <Icone className="size-3.5" />
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1 rounded-full bg-primary-suave px-2 py-0.5 text-label font-semibold text-primary-text"><Sparkles className="size-3" />IA</span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full w-4/5 rounded-full bg-primary" /></span>
      </div>
    </CartaoIlustrado>
  );
}
