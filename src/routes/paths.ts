/**
 * Mapa central de rotas da aplicação.
 * Todos os links internos devem usar estas constantes (nunca strings soltas).
 */
export const ROUTES = {
  home: "/",
  sobre: "/sobre",
  projetos: "/projetos",
  projetoDetalhe: (slug: string) => `/projetos/${slug}`,
  pesquisas: "/pesquisas",
  time: "/time",
  contato: "/contato",
  trabalheConosco: "/trabalhe-conosco",

  // Âncoras da página inicial
  homeEquipe: "/#equipe",
  homeContato: "/#contato",

  // Painel administrativo (CMS)
  cms: {
    visaoGeral: "/cms",
    time: "/cms/time",
    projetos: "/cms/projetos",
    reunioes: "/cms/reunioes",
    relatorios: "/cms/relatorios",
    configuracoes: "/cms/configuracoes",
  },
} as const;
