interface ProjetoProps {
  id: number;
  title: string;
  description: string;
  categoria: string;
  year: number;
  image: string;
  slug: string;
}

const projetosData: ProjetoProps[] = [
  {
    id: 1,
    title:
      "Avaliação das potencialidades do Espírito Santo para suporte ao descomissionamento offshore e à reciclagem sustentável de plataformas e estruturas marítimas",
    description:
      "Analisar as potencialidades, limitações e oportunidades do Estado do Espírito Santo para suportar as atividades de descomissionamento offshore e reciclagem sustentável de plataformas, navios e estruturas marítimas.",
    categoria: "Descomissionamento Offshore",
    year: 2026,
    image: "/assets/projetos/descomissionamento-es.png",
    slug: "potencialidades-espirito-santo",
  },
  {
    id: 2,
    title:
      "Estratégia Integrada de Logística Reversa e Destinação Sustentável para o Descomissionamento de Ativos BECCS",
    description:
      "Desenvolver um estudo técnico-comercial para a destinação final sustentável dos materiais oriundos do descomissionamento, com foco na logística reversa, reaproveitamento de materiais e rastreabilidade.",
    categoria: "Descomissionamento Offshore",
    year: 2026,
    image: "/assets/projetos/project10.jpg",
    slug: "logistica-reversa-beccs",
  },
  {
    id: 3,
    title:
      "Plataforma SGIMP - Sistema de Gestão Integrada de Materiais e Processos",
    description:
      "Plataforma para integrar e otimizar a gestão de materiais, ativos e processos operacionais, utilizando tecnologia RFID, rastreabilidade e controles inteligentes.",
    categoria: "Logística e transporte",
    year: 2026,
    image: "/assets/projetos/descomissionamento-es.png",
    slug: "plataforma-sgimp",
  },
  {
    id: 4,
    title:
      "Suporte técnico e científico para a seleção de instalações de reciclagem da plataforma P-65",
    description:
      "Desenvolver uma solução integrada de suporte técnico e científico para o descomissionamento da plataforma P-65, considerando requisitos ambientais, operacionais e de engenharia.",
    categoria: "Descomissionamento Offshore",
    year: 2026,
    image: "/assets/projetos/project2.jpg",
    slug: "reciclagem-plataforma-p65",
  },
  {
    id: 5,
    title:
      "Desenvolvimento de Ferramentas para Tele Operações Intrusivas em Dutos",
    description:
      "Desenvolvimento de ferramentas específicas para operações de manutenção, inspeção, reparo e recuperação de dutos submarinos.",
    categoria: "Descomissionamento Offshore",
    year: 2026,
    image: "/assets/projetos/project3.png",
    slug: "ferramentas-teleoperacoes-dutos",
  },
  {
    id: 6,
    title:
      "Projeto de Pesquisa, Desenvolvimento e Inovação em Descomissionamento e Reciclagem de Navios",
    description:
      "Desenvolver metodologias, modelos computacionais e estudos técnico-científicos para promover sustentabilidade ambiental, inovação e geração de conhecimento.",
    categoria: "Descomissionamento Offshore",
    year: 2026,
    image: "/assets/projetos/project4.jpg",
    slug: "pesquisa-reciclagem-navios",
  },
  {
    id: 7,
    title:
      "Estudo do Armazenamento ao Encerramento de Poço Estratigráfico na Cadeia BECCS da FS",
    description:
      "Desenvolver um plano de descomissionamento de poços voltados ao armazenamento geológico de CO₂, considerando riscos operacionais e regulamentação brasileira.",
    categoria: "Descomissionamento Offshore",
    year: 2025,
    image: "/assets/projetos/project5.jpg",
    slug: "armazenamento-encerramento-beccs",
  },
  {
    id: 8,
    title:
      "Estudo da Infraestrutura Portuária para Reciclagem no Contexto do Descomissionamento Offshore em Sergipe",
    description:
      "Analisar a viabilidade da infraestrutura portuária de Sergipe para atender às demandas do descomissionamento offshore.",
    categoria: "Descomissionamento Offshore",
    year: 2025,
    image: "/assets/projetos/project6.jpg",
    slug: "infraestrutura-portuaria-sergipe",
  },
  {
    id: 9,
    title:
      "Processo para mitigação da absorção de umidade e redução da emissão eólica de minério de ferro",
    description:
      "Avaliar soluções para mitigar a emissão de minério de ferro durante o transporte, reduzindo a absorção de umidade e a emissão de material particulado.",
    categoria: "Logística e transporte",
    year: 2025,
    image: "/assets/projetos/project7.webp",
    slug: "mitigacao-umidade-minerio-ferro",
  },
  {
    id: 10,
    title:
      "Projeto conceitual para instalação de reciclagem de navios e plataformas na Barra do Furado (RJ)",
    description:
      "Desenvolver um projeto conceitual para implantação de uma instalação de reciclagem, considerando aspectos regulatórios, técnicos, ambientais e operacionais.",
    categoria: "Redução da umidade em minério de ferro",
    year: 2025,
    image: "/assets/projetos/project8.jpg",
    slug: "reciclagem-barra-do-furado",
  },
  {
    id: 11,
    title:
      "Método Lean Thinking para modelagem de limpeza e desmantelamento de plataforma semissubmersível",
    description:
      "Desenvolver um modelo estruturado para otimizar o processo de limpeza e desmantelamento de instalações offshore, com foco em eficiência técnica e sustentabilidade.",
    categoria: "Descomissionamento Offshore",
    year: 2024,
    image: "/assets/projetos/project9.jpeg",
    slug: "lean-thinking-desmantelamento",
  },
];

export default projetosData;
