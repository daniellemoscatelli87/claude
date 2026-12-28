// ⚠ SIMULAÇÃO: CASES FICTÍCIOS, SÓ PARA MOSTRAR O LAYOUT DA PÁGINA.
// Nenhum destes nomes é cliente da Dani Moscatelli. Todos têm isMock: true, aparecem com "Exemplo de layout",
// não têm link nem rota e somem sozinhos quando a página é publicada (ver dados/index.ts).
// Para retirar de vez: apague este arquivo e a linha que o importa em dados/index.ts.
import type { CaseDeExemplo } from "./tipos";

const exemplo = (c: Omit<CaseDeExemplo, "isMock" | "estado" | "composicao">): CaseDeExemplo => ({ ...c, isMock: true, estado: "exemplo", composicao: "geometrica" });

export const CASES_DE_EXEMPLO: CaseDeExemplo[] = [
  exemplo({
    slug: "exemplo-banco-aurora",
    cliente: "Banco Aurora",
    contextoDoCliente: "Serviços financeiros",
    meuPapel: "Service Design Lead",
    periodo: "2025",
    titulo: "Uma jornada de crédito mais clara para quem empreende",
    descricao: "Redesenho da experiência de solicitação, análise e acompanhamento de crédito para pequenas empresas.",
    resultado: "Jornada especificada de ponta a ponta",
    tags: ["Service Design", "Estratégia"],
  }),
  exemplo({
    slug: "exemplo-vela-saude",
    cliente: "Vela Saúde",
    contextoDoCliente: "Saúde digital",
    meuPapel: "Product Discovery Lead",
    periodo: "2025",
    titulo: "Menos fricção entre o cuidado e a agenda do paciente",
    descricao: "Investigação de barreiras no agendamento e definição de uma estratégia de evolução para o aplicativo.",
    resultado: "Oportunidades priorizadas com evidências",
    tags: ["Product Discovery", "Inovação"],
  }),
  exemplo({
    slug: "exemplo-orbe-logistica",
    cliente: "Orbe Logística",
    contextoDoCliente: "Operações e transporte",
    meuPapel: "UX Research Lead",
    periodo: "2024",
    titulo: "O que a operação sabia, mas o sistema não mostrava",
    descricao: "Pesquisa de campo e síntese de evidências para orientar decisões sobre rastreamento e comunicação.",
    resultado: "Diagnóstico validado com a operação",
    tags: ["UX Research", "Service Design"],
  }),
  exemplo({
    slug: "exemplo-casa-lume",
    cliente: "Casa Lume",
    contextoDoCliente: "Varejo e moradia",
    meuPapel: "Design Lead",
    periodo: "2024",
    titulo: "Da inspiração à compra sem perder o contexto do lar",
    descricao: "Estratégia de experiência para conectar descoberta de produtos, projeto de ambientes e atendimento consultivo.",
    resultado: "Conceito de serviço priorizado",
    tags: ["Estratégia", "Inovação"],
  }),
  exemplo({
    slug: "exemplo-nuvem-rural",
    cliente: "Nuvem Rural",
    contextoDoCliente: "Agronegócio",
    meuPapel: "Business Designer",
    periodo: "2023",
    titulo: "Um modelo de serviço para decisões no campo",
    descricao: "Mapeamento de atores, oportunidades e proposta de valor para uma plataforma de gestão agrícola.",
    resultado: "Modelo de negócio estruturado",
    tags: ["Business Design", "Estratégia"],
  }),
  exemplo({
    slug: "exemplo-instituto-prisma",
    cliente: "Instituto Prisma",
    contextoDoCliente: "Educação",
    meuPapel: "Diretora de Design",
    periodo: "2023",
    titulo: "Governança para uma experiência de aprendizagem consistente",
    descricao: "Estruturação de método, rituais e critérios de qualidade para produtos educacionais digitais.",
    resultado: "Operação de Design estruturada",
    tags: ["Design Leadership", "Inovação"],
  }),
];
