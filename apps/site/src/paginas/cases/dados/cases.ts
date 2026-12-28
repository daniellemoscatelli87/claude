// Cases REAIS do portfólio. Para incluir um novo, acrescente um item aqui (ver docs/engineering/SITE_REACT.md, seção 6h).
import type { CaseReal } from "./tipos";

export const CASES_REAIS: CaseReal[] = [
  {
    slug: "evup",
    cliente: "Evup",
    contextoDoCliente: "Healthtech e beautytech",
    meuPapel: "Diretora de Design e Inovação",
    periodo: "dez. 2023 a dez. 2024",
    titulo: "Da ausência de Design a uma operação orientada por evidências",
    descricao:
      "Estruturei o departamento de Inovação e Design, criei o Innovation Lab e liderei com meu time o discovery do Connect 2.0 para transformar baixa adoção, decisões sem evidências e processos fragmentados em método, estratégia de produto e proposta de reposicionamento.",
    resultado: "Estágio 3 de maturidade em UX",
    contextoDoResultado: "Modelo NN/g, alcançado em seis meses",
    tags: ["Design Leadership", "Inovação", "Product Discovery", "Service Design", "Research Ops"],
    estado: "publicado",
    rota: "/cases/evup",
    destaque: true,
    composicao: "evup",
  },
];
