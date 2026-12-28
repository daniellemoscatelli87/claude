// Cabeçalho das seções do site (Projeto Piloto, Início, Rede de Parceiros, Cases): selo (opcional), título (com **destaque**) e texto,
// centralizados, entrando ao rolar. Só peças do DS: SurgirAoRolar, EtiquetaDeSecao e Heading. Seção escura: a etiqueta
// fica dentro de .dark, para usar os tokens do tema escuro do DS (29/11/2026).
import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";
import { EtiquetaDeSecao } from "@/components/ui/etiqueta";
import { SurgirAoRolar } from "@/components/ui/surgir-ao-rolar";

export function CabecalhoDeSecao({ id, selo, titulo, children, escuro = false }: { id: string; selo?: string; titulo: string; children?: ReactNode; escuro?: boolean }) {
  return (
    <SurgirAoRolar as="header" escalonar className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
      {selo && (escuro ? <div className="dark"><EtiquetaDeSecao>{selo}</EtiquetaDeSecao></div> : <EtiquetaDeSecao>{selo}</EtiquetaDeSecao>)}
      <Heading level={2} id={id} size="section" className={escuro ? "text-white sm:text-h2" : "sm:text-h2"}>
        {titulo}
      </Heading>
      {children}
    </SurgirAoRolar>
  );
}
