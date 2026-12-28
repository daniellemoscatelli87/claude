// Cartões ilustrados que flutuam em volta da foto do hero de cases (modelo enviado pela dona do produto, 28/12/2026):
// "Dashboard de negócio" (gráfico de área e anel), "Jornada do usuário" (pessoa e etapas) e "Interface (UI)" (três telas).
// São decorativos (aria-hidden): a página já diz o que importa em texto. Feitos só com tokens do DS (cores, raios,
// bordas, tipografia) e com o movimento do CartaoFlutuante do DS: entram subindo e flutuam devagar; com "menos
// movimento", ficam parados. Card só com borda, sem sombra parada (D-041).
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChartColumn, Ellipsis, Layers, UserRound } from "lucide-react";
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

export function CartaoDashboard({ titulo, className }: { titulo: string; className?: string }) {
  return (
    <CartaoIlustrado icone={<ChartColumn />} titulo={titulo} className={className}>
      <div className="flex items-end gap-4">
        <div className="flex flex-1 flex-col gap-2">
          <Linha className="w-3/5" />
          <svg viewBox="0 0 140 64" className="h-auto w-full" fill="none" focusable="false">
            <path d="M2 56 C20 44 30 52 46 40 S70 46 84 34 S110 30 122 16 L138 6 L138 62 L2 62 Z" className="fill-primary/15" />
            <path d="M2 56 C20 44 30 52 46 40 S70 46 84 34 S110 30 122 16 L138 6" className="stroke-primary" strokeWidth={2} strokeLinecap="round" />
          </svg>
        </div>
        <div className="flex flex-col items-center gap-2">
          <svg viewBox="0 0 48 48" className="size-12" fill="none" focusable="false">
            <circle cx="24" cy="24" r="17" className="stroke-muted" strokeWidth={7} />
            <circle cx="24" cy="24" r="17" className="stroke-primary" strokeWidth={7} strokeDasharray="78 107" strokeLinecap="round" transform="rotate(-90 24 24)" />
          </svg>
          <Linha className="w-10" />
          <Linha className="w-8" />
        </div>
      </div>
    </CartaoIlustrado>
  );
}

export function CartaoJornada({ titulo, className }: { titulo: string; className?: string }) {
  return (
    <CartaoIlustrado icone={<UserRound />} titulo={titulo} className={className}>
      <div className="flex items-center gap-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-suave text-primary"><UserRound className="size-4" /></span>
        <div className="relative flex flex-1 items-center justify-between">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
          {[0, 1, 2].map((i) => <span key={i} className="relative size-2 rounded-full bg-muted-foreground/40" />)}
          <span className="relative size-3 rounded-full bg-primary" />
        </div>
      </div>
      <div className="flex justify-between gap-3 pl-9">
        {[0, 1, 2, 3].map((i) => <Linha key={i} className="flex-1" />)}
      </div>
    </CartaoIlustrado>
  );
}

export function CartaoInterface({ titulo, className }: { titulo: string; className?: string }) {
  return (
    <CartaoIlustrado icone={<Layers />} titulo={titulo} className={className}>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex aspect-[9/16] flex-col gap-1 rounded-md border border-border bg-background p-1">
            <svg viewBox="0 0 24 16" className="h-auto w-full rounded-sm bg-muted" fill="none" focusable="false">
              <path d="M2 14 L9 6 L14 11 L17 8 L22 14 Z" className="fill-muted-foreground/25" />
            </svg>
            <Linha className="w-4/5" />
            <Linha className="w-3/5" />
            {i === 1 && <span className="mt-auto block h-1.5 rounded-full bg-primary" />}
          </div>
        ))}
      </div>
    </CartaoIlustrado>
  );
}
