"use client";

import * as React from "react";
import { cn } from "./utils";
import { DicaDeAvatar } from "./tooltip";

/**
 * AvatarCircles — portado do Magic UI (magicui.design/docs/components/avatar-circles).
 *
 * Círculos de avatares sobrepostos com um último círculo "+N".
 * Adaptações ao design system: bordas em `border-background` (funciona nos temas claro e escuro),
 * o círculo "+N" usa `foreground`/`background`, e o "+N" só vira link quando `moreHref` é informado.
 * Cada avatar aceita `name` para o texto alternativo da imagem.
 *
 * Modo decorativo (`decorativo`, 28/11/2026): as fotos são só ilustração (por exemplo, ao lado de "800 pessoas já
 * encontraram seus looks"), então não são links, não recebem foco e ficam fora dos leitores de tela (a frase ao lado
 * já diz o que importa). Também sem link: o avatar sem `profileUrl`, que vira só a foto com o nome no texto alternativo.
 *
 * Tooltip do avatar (30/11/2026, tipo 5 do padrão de balões): fora do modo decorativo, cada avatar com `name` mostra a
 * DicaDeAvatar do DS (foto, nome e, com `papel`, o papel da pessoa) ao passar o mouse, focar ou tocar. Sem link, o
 * avatar recebe foco (tabIndex 0) só para a dica abrir no teclado. Nunca o title do navegador.
 */
export interface Avatar {
  imageUrl: string;
  /** Página da pessoa. Sem ele (ou com `decorativo`), a foto não é link. */
  profileUrl?: string;
  /** Nome da pessoa, usado no texto alternativo e na dica. */
  name?: string;
  /** Papel da pessoa ("CTO @ TechBR", "Cliente"), na dica, embaixo do nome. */
  papel?: string;
}

export interface AvatarCirclesProps {
  className?: string;
  /** Número que aparece no último círculo. */
  numPeople?: number;
  avatarUrls: Avatar[];
  /** Destino do círculo "+N" (por exemplo, a lista completa). Sem ele, o "+N" não é clicável. */
  moreHref?: string;
  /** Tamanho dos círculos. */
  size?: "sm" | "md" | "lg";
  /** Fotos só de enfeite: sem links, sem foco e escondidas dos leitores de tela (aria-hidden). */
  decorativo?: boolean;
}

const sizes = {
  sm: { box: "h-8 w-8 text-caption", px: 32, gap: "-space-x-3" },
  md: { box: "h-10 w-10 text-xs", px: 40, gap: "-space-x-4" },
  lg: { box: "h-12 w-12 text-sm", px: 48, gap: "-space-x-4" },
} as const;

export const AvatarCircles = ({ numPeople, className, avatarUrls, moreHref, size = "md", decorativo = false }: AvatarCirclesProps) => {
  const s = sizes[size];
  const comLinkNoMais = !!moreHref && !decorativo;
  const More = comLinkNoMais ? "a" : "span";
  return (
    <div data-slot="avatar-circles" data-decorativo={decorativo || undefined} aria-hidden={decorativo || undefined} className={cn("z-10 flex rtl:space-x-reverse", s.gap, className)}>
      {avatarUrls.map((url, index) => {
        const img = (
          <img
            className={cn("rounded-full border-2 border-background object-cover", s.box)}
            src={url.imageUrl}
            width={s.px}
            height={s.px}
            alt={decorativo ? "" : url.name ?? `Avatar ${index + 1}`}
          />
        );
        if (decorativo) return <span key={index} className="shrink-0 rounded-full">{img}</span>;
        const foco = "shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
        const avatar = url.profileUrl ? (
          <a key={index} href={url.profileUrl} target="_blank" rel="noopener noreferrer" className={foco}>
            {img}
          </a>
        ) : (
          <span key={index} tabIndex={url.name ? 0 : undefined} className={foco}>{img}</span>
        );
        return url.name ? (
          <DicaDeAvatar key={index} nome={url.name} papel={url.papel} foto={url.imageUrl}>{avatar}</DicaDeAvatar>
        ) : avatar;
      })}
      {(numPeople ?? 0) > 0 && (
        <More
          {...(comLinkNoMais ? { href: moreHref } : {})}
          className={cn(
            "flex items-center justify-center rounded-full border-2 border-background bg-foreground text-center font-medium text-background",
            comLinkNoMais && "transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            s.box,
          )}
        >
          +{numPeople}
        </More>
      )}
    </div>
  );
};
