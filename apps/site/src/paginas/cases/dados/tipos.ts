// Modelo de dados de um case da página /cases/ (dados separados da apresentação).
// Campos opcionais ausentes não deixam buracos nem divisores soltos no card.

/** Natureza do projeto. Os seis primeiros são os filtros da página. */
export type TagDeCase =
  | "Design Leadership"
  | "Product Discovery"
  | "Service Design"
  | "Inovação"
  | "Estratégia"
  | "Business Design"
  | "Product Delivery"
  | "UX Research"
  | "Product Design"
  | "Design Ops"
  | "Research Ops";

/** publicado: tem página própria (rota obrigatória). em-preparacao: aparece com "Em preparação", sem link. exemplo: só layout. */
export type EstadoDoCase = "publicado" | "em-preparacao" | "exemplo";

/** Imagem real e autorizada do case. alt obrigatório quando a imagem informa algo; vazio quando é decorativa. */
export type ImagemDoCase = { src: string; alt: string; legenda?: string };

/** Composição visual própria (HTML/CSS/SVG), usada enquanto não há imagem real. Sem imagem e sem composição, o card fica só com o texto. */
export type ComposicaoDoCase = "evup";

type BaseDoCase = {
  slug: string;
  cliente: string;
  contextoDoCliente?: string;
  /** Título estratégico. */
  titulo: string;
  meuPapel: string;
  periodo?: string;
  descricao: string;
  tags: TagDeCase[];
  /** Resultado de leitura rápida. Sem métrica defensável, use uma entrega ou decisão. Nunca número decorativo. */
  resultado?: string;
  contextoDoResultado?: string;
  destaque?: boolean;
  imagem?: ImagemDoCase;
  composicao?: ComposicaoDoCase;
};

export type CaseReal =
  | (BaseDoCase & { isMock?: false; estado: "publicado"; rota: string })
  | (BaseDoCase & { isMock?: false; estado: "em-preparacao"; rota?: undefined });

/** Case fictício, só para mostrar o layout. Nunca tem link nem rota. */
export type CaseDeExemplo = BaseDoCase & { isMock: true; estado: "exemplo"; rota?: undefined };

export type Case = CaseReal | CaseDeExemplo;
