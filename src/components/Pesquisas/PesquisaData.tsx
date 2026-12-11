export interface Pesquisa {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  autores: string[];
  ano: number;
  url: string;
}

const pesquisasData: Pesquisa[] = [
  {
    id: 1,
    titulo:
      "Identificação dos riscos associados à aplicação de revestimentos poliméricos no transporte ferroviário de minério de ferro",
    descricao:
      "O Brasil, grande produtor de minério de ferro, utiliza majoritariamente o transporte ferroviário, que está associado à emissão de poeira por arraste eólico. Essas partículas impactam a qualidade do ar, a saúde pública e geram prejuízos econômicos em diferentes setores. Como forma de mitigação, destacam-se soluções poliméricas que formam um filme protetor sobre a carga, reduzindo a dispersão de poeira. No entanto, sua eficácia pode variar devido a fatores técnicos, climáticos e operacionais.",
    categoria: "Tecnologia",
    autores: [
      "Bárbara Louise Lemos Drumond Silva",
      "Henrique Rocha",
      "Letícia Vitorazi",
      "Newton Narciso Pereira",
    ],
    ano: 2025,
    url: "https://doi.org/10.29327/9786527222170.1317232",
  },
  {
    id: 2,
    titulo:
      "Gestão de materiais perigosos sólidos no descomissionamento de embarcações: impactos ambientais e estratégias de reciclagem",
    descricao:
      "Ao atingirem seu tempo de vida útil, embarcações e plataformas marítimas são encaminhadas para descomissionamento. Os materiais perigosos que fazem parte da estrutura das embarcações emergem como pontos de grande preocupação devido à complexidade de sua natureza química, o que os torna um grande desafio para a reciclagem naval, para a saúde dos ecossistemas e da vida humana. Neste contexto, o presente trabalho caracteriza os materiais perigosos sólidos em termos de sua ocorrência em embarcações, os impactos ambientais e à saúde oriundos de seu manejo, e práticas emergentes para seu gerenciamento através de uma pesquisa bibliográfica exploratória. Os resultados sugerem a necessidade do atendimento às normatizações de reciclagem para garantir a destinação final ambientalmente adequada desses materiais.",
    categoria: "Engenharia",
    autores: [
      "Denise de Castro Bertagnolli",
      "Eduarda Campos Martins",
      "José Mauro Moraes Juníor",
      "Juliana Rodrigues Lima dos Santos",
      "Maria Eduarda Aguiar Mariano",
      "Milene França",
      "Newton Narciso Pereira",
    ],
    ano: 2025,
    url: "https://atenaeditora.com.br/catalogo/post/gestao-de-materiais-perigosos-solidos-no-descomissionamento-de-embarcacoes-impactos-ambientais-e-estrategias-de",
  },
  {
    id: 3,
    titulo:
      "Proposta de economia circular no Brasil para os itens de mobiliário removidos das embarcações",
    descricao:
      "A reciclagem de navios é uma prática essencial para o desenvolvimento sustentável, pois reduz riscos ambientais e operacionais e promove a economia circular ao reaproveitar materiais de embarcações em fim de vida. O estudo analisa o reuso social de mobiliários retirados de navios no Brasil, utilizando uma abordagem qualitativa baseada em estudo de caso. Foram selecionados 198 itens de uma plataforma flutuante no Espírito Santo para possível doação. Os destinos considerados incluem instituições sociais como ONGs, igrejas, asilos, creches e escolas, levando em conta necessidades, localização, custos e aspectos estratégicos da empresa doadora.",
    categoria: "Engenharia",
    autores: [
      "Camila Aparecida Maciel da Silveira",
      "Newton Narciso Pereira",
      "Thales Pamplona Barroso Meireles",
      "Leilane Louzada Lima",
      "Bárbara Louise Lemos Drumond Silva",
      "Felipe Ferreira Lacerda",
    ],
    ano: 2025,
    url: "https://www.even3.com.br/anais/saepro2025-622279/1387554-proposta-de-economia-circular-no-brasil-para-os-itens-de-mobiliario-removidos-das-embarcacoes/",
  },
  {
    id: 4,
    titulo:
      "Gestão de compostos orgânicos presentes em retardantes de chama e fluidos refrigerantes na reciclagem de embarcações",
    descricao:
      "O descomissionamento de embarcações e plataformas marítimas exige reciclagem em instalações apropriadas devido à presença de substâncias perigosas como PFOS, PCBs, PBBs, PBDEs, SCCPs e ODS, que podem causar impactos ambientais e à saúde humana por sua persistência e toxicidade. O estudo analisa a ocorrência desses compostos em navios, especialmente retardantes de chama e fluidos refrigerantes, por meio de revisão bibliográfica. Conclui-se que a gestão segura desses materiais depende da identificação via Inventário de Materiais Perigosos (IHM), da segregação de poluentes orgânicos persistentes e do controle de substâncias destruidoras da camada de ozônio, garantindo sua destinação adequada e reduzindo riscos ambientais.",
    categoria: "Engenharia",
    autores: [
      "Juliana Rodrigues Lima dos Santos",
      "Eduarda Campos Martins",
      "Giovana da Silva Joaquim",
      "Lorena Barreto Braz",
      "Denise de Castro Bertagnolli",
      "Newton Narciso Pereira",
    ],
    ano: 2025,
    url: "https://www.even3.com.br/anais/saepro2025-622279/1387562-gestao-de-compostos-organicos-presentes-em-retardantes-de-chama-e-fluidos-refrigerantes-na-reciclagem-de-embarca/",
  },
  {
    id: 5,
    titulo:
      "Gerenciamento de materiais radioativos de ocorrência natural na indústria de óleo e gás: uma análise baseada em matriz SWOT",
    descricao:
      "Este trabalho aborda o gerenciamento de Materiais Radioativos de Ocorrência Natural (NORM) gerados na indústria de óleo e gás, destacando a importância de sua adequada gestão para a proteção dos ecossistemas e da saúde humana. O estudo tem como objetivo analisar esse gerenciamento no Brasil por meio da construção de uma matriz SWOT, identificando forças, fraquezas, oportunidades e ameaças, com base em um levantamento bibliográfico qualitativo e exploratório. Os resultados evidenciam estratégias e alternativas para o tratamento dos resíduos, com destaque para a técnica de vitrificação como solução promissora. Observa-se que os principais desafios estão relacionados à ausência de locais apropriados para a disposição final dos rejeitos, apesar da existência de regulamentações nacionais específicas. Conclui-se que a gestão eficaz dos NORM requer marcos regulatórios sólidos, infraestrutura adequada, controles técnicos e maior conscientização, sendo fundamental o desenvolvimento de políticas públicas e pesquisas voltadas a soluções sustentáveis diante do aumento da geração desses resíduos no setor de petróleo e gás.",
    categoria: "Engenharia",
    autores: [
      "Misael Santini de Freitas",
      "Maria Eduarda Aguiar Mariano",
      "Camila Aparecida Maciel da Silveira",
      "Denise de Castro Bertagnolli",
      "Guilherme Coltri Peres Ramos",
      "Newton Narciso Pereira",
    ],
    ano: 2025,
    url: "https://www.even3.com.br/anais/saepro2025-622279/1387195-gerenciamento-de-materiais-radioativos-de-ocorrencia-natural-(norm)-na-industria-de-oleo-e-gas--uma-analise-base/",
  },
  {
    id: 6,
    titulo:
      "Potencial de geração de créditos de carbono na reciclagem de grandes embarcações no Brasil",
    descricao:
      "Este estudo analisa o potencial de geração de créditos de carbono na reciclagem do FPSO Cidade de Niterói, comparando dois cenários: reciclagem em território nacional e exportação da unidade para a Dinamarca. Foram estimadas as emissões de gases de efeito estufa (GEE) associadas ao transporte marítimo e as emissões evitadas pela reciclagem do aço, considerando que cada tonelada de sucata metálica reaproveitada evita a emissão de 1,5 tCO₂eq em comparação à produção primária. Os resultados indicam que a reciclagem no Brasil pode reduzir aproximadamente 2.420 tCO₂eq em emissões de transporte e evitar cerca de 56.400 tCO₂eq por meio do reaproveitamento de cerca de 37 mil toneladas de aço, totalizando um potencial de 58.820 créditos de carbono. O valor estimado desses créditos no mercado voluntário internacional é de aproximadamente US$ 384 mil. Conclui-se que a internalização da reciclagem de unidades offshore no Brasil traz benefícios ambientais, econômicos e estratégicos, contribuindo para a economia circular, a redução da pegada de carbono e o fortalecimento da cadeia siderúrgica nacional, em alinhamento às metas de descarbonização e à transição para uma siderurgia de baixo carbono.",
    categoria: "Engenharia",
    autores: [
      "José Mauro Moraes Junior",
      "Maria Eduarda Schumann",
      "Camila Aguiar Diniz",
      "Camila Aparecida Maciel da Silveira",
      "Newton Narciso Pereira",
      "Denise de Castro Bertagnolli",
    ],
    ano: 2025,
    url: "https://www.even3.com.br/anais/saepro2025-622279/1389041-potencial-de-geracao-de-creditos-de-carbono-na-reciclagem-de-grandes-embarcacoes-no-brasil--estudo-de-caso-do-fp/",
  },
  {
    id: 7,
    titulo:
      "Reciclagem de embarcações militares: um levantamento das práticas internacionais",
    descricao:
      "Este estudo analisa os desafios do descomissionamento e reciclagem de embarcações militares no Brasil, considerando aspectos logísticos, ambientais, legais e tecnológicos que impactam a eficiência do processo e elevam o risco de passivos socioambientais. Destaca-se a ausência de um marco regulatório federal consolidado e de estaleiros certificados, o que limita a adoção de práticas alinhadas a padrões internacionais, como a Convenção de Hong Kong (2009) e diretrizes da Organização Marítima Internacional (IMO). A pesquisa, baseada em revisão de estudos nacionais e internacionais, identifica entraves, oportunidades e recomendações para o setor, evidenciando a reciclagem de navios como um vetor estratégico capaz de gerar empregos qualificados, fortalecer a Base Industrial de Defesa e contribuir para a economia circular. Como contribuição, propõe-se um modelo nacional estruturado em três eixos — técnico-ambiental, institucional e estratégico-industrial — com ênfase na criação de centros de reciclagem certificados por meio de parcerias público-privadas. O modelo visa reduzir a improvisação, ampliar a rastreabilidade e consolidar a soberania ambiental e tecnológica do Brasil no setor de defesa.",
    categoria: "Engenharia",
    autores: [
      "José Mauro Moraes Junior",
      "Maria Eduarda Schumann",
      "Camila Aguiar Diniz",
      "Camila Aparecida Maciel da Silveira",
      "Newton Narciso Pereira",
      "Denise de Castro Bertagnolli",
    ],
    ano: 2025,
    url: "https://www.even3.com.br/anais/saepro2025-622279/1388925-reciclagem-de-embarcacoes-militares--um-levantamento-das-praticas-internacionais/",
  },
  {
    id: 8,
    titulo:
      "Os impactos da ratificação da Convenção de Hong Kong na destinação de resíduos provenientes do desmantelamento naval",
    descricao:
      "As embarcações e plataformas marítimas devem ser recicladas em instalações adequadas ao final de sua vida útil, porém a maior parte do desmantelamento mundial ainda ocorre no Sul da Ásia, devido aos baixos custos e à menor rigidez das normas ambientais e trabalhistas. Este estudo analisa esse cenário por meio de uma pesquisa qualitativa baseada em relatórios da NGO Shipbreaking Platform (2012–2025), utilizando o Power BI para avaliar indicadores de destinação de navios. Os resultados mostram que, antes da entrada em vigor da Convenção Internacional de Hong Kong (HKC) em 2025, o fluxo de embarcações para a região permaneceu praticamente constante, indicando que a convenção, por si só, pode não ser suficiente para alterar esse padrão. Conclui-se que são necessários novos indicadores, maior fiscalização internacional e medidas complementares para promover uma reciclagem naval mais segura e sustentável.",
    categoria: "Engenharia",
    autores: [
      "Thales Pamplona Barroso Meireles",
      "Giovana da Silva Joaquim",
      "Juliana Rodrigues Lima dos Santos",
      "Vitor dos Santos Ortiz",
      "Laís Souza da Silveira",
      "Newton Narciso Pereira",
    ],
    ano: 2025,
    url: "https://www.even3.com.br/anais/saepro2025-622279/1415846-os-impactos-da-ratificacao-da-convencao-de-hong-kong-na-destinacao-de-residuos-provenientes-do-desmantelamento-n/",
  },
  {
    id: 9,
    titulo:
      "Aplicação do Building Information Modeling (BIM) na gestão integrada de SMS durante a reciclagem de plataformas offshore",
    descricao:
      "O envelhecimento das unidades offshore tem intensificado as atividades de descomissionamento e reciclagem na indústria de óleo e gás, tornando essencial a adoção de métodos que garantam a rastreabilidade e a integridade das informações ao longo de todo o ciclo de vida dessas instalações. No Brasil, a crescente demanda por descomissionamento evidencia a necessidade de soluções que promovam segurança, eficiência e sustentabilidade na destinação das estruturas desativadas. Nesse contexto, a digitalização de dados e a aplicação da metodologia Building Information Modeling (BIM) destacam-se como estratégias para integrar informações técnicas, representar com precisão o estado real das unidades e apoiar decisões durante a reciclagem, contribuindo para processos mais controlados, rastreáveis e ambientalmente responsáveis.",
    categoria: "Engenharia",
    autores: [
      "Matheus Rodrigues de Sá da Silva Capella",
      "Roger Matsumoto Moreira",
      "Newton Narciso Pereira",
    ],
    ano: 2025,
    url: "https://www.even3.com.br/anais/saepro2025-622279/1388319-aplicacao-do-building-information-modeling-(bim)-na-gestao-integrada-de-sms-durante-a-reciclagem-de-plataformas-/",
  },
  {
    id: 10,
    titulo:
      "Desempenho de cortina de bolhas frente à bioincrustação marinha no Porto do Açu (RJ)",
    descricao:
      "A bioincrustação, caracterizada pelo acúmulo indesejado de organismos em superfícies submersas, representa um desafio significativo para diversos setores, incluindo transporte marítimo, aquicultura e indústrias de energia. Esse fenômeno aumenta o arrasto hidrodinâmico em cascos de navios, resultando em maior consumo de combustível. Diversas técnicas são usadas para combater a bioincrustação. Dentre elas os métodos tradicionais, como remoção manual e jato de alta pressão, que são eficazes em pequena escala, mas demandam mão de obra intensiva, são onerosos e frequentemente prejudiciais ao meio ambiente, e as tintas anti-incrustantes, que embora eficazes, geram preocupações ambientais devido ao uso de biocidas como o tributilestanho (TBT), banido em 2008, e cujos substitutos ainda têm eficácia e impactos incertos. Nesse contexto, cresce a busca por métodos alternativos mais eficazes e sustentáveis, entre os quais se destacam as cortinas de bolhas e fluxos de aeração, capazes de criar condições desfavoráveis ao assentamento de organismos incrustantes. O presente estudo avaliou a aplicação de cortinas contínuas de bolhas para suprimir a bioincrustação em placas experimentais (PE) instaladas em águas tropicais no Porto do Açu, Rio de Janeiro, Brasil.",
    categoria: "Engenharia",
    autores: [
      "Bárbara Louise Lemos Drummons Silva",
      "Rafael de Senna Assis",
      "Allan de Oliveira Alves Alberice",
      "Rodrigo Soares Pessanha D'Almeida",
      "Newton Narciso Pereira",
    ],
    ano: 2025,
    url: "https://www.even3.com.br/anais/vii-semmat/1318352-desempenho-de-cortina-de-bolhas-frente-a-bioincrustacao-marinha-no-porto-do-acu-(rj)/",
  },
  {
    id: 11,
    titulo:
      "Reciclagem de navios e plataformas offshore: revisão das tecnologias de corte e suas aplicações no cenário global",
    descricao:
      "Este trabalho analisa criticamente as tecnologias de corte aplicadas no desmonte de navios e plataformas offshore, comparando sua eficiência, impactos ambientais e riscos laborais. A metodologia combina revisão bibliográfica em bases como Scopus e Web of Science com análise de dados industriais a partir de websites. Os resultados mostram que métodos sustentáveis, como jato d'água, superam técnicas tradicionais, como oxigás, em termos de segurança e sustentabilidade, especialmente em diques secos. Conclui-se que o Brasil, com seu potencial hídrico e energético, pode liderar a adoção de tecnologias sustentáveis durante a reciclagem de plataformas, alinhando produtividade à economia circular.",
    categoria: "Engenharia",
    autores: [
      "José Mauro Moraes Junior",
      "Fernanda Santos Augusto",
      "Bruna Sartes Barbosa",
      "Denise de Castro Bertagnolli",
      "Newton Narciso Pereira",
      "Milene França",
      "Carlos Alexandre Alves Vasconcellos",
    ],
    ano: 2025,
    url: "https://abmproceedings.com.br/pt-br/article/reciclagem-de-navios-e-plataformas-offshore-revisao-das-tecnologias-de-corte-e-suas-aplicacoes-no-cenario-global",
  },
  {
    id: 12,
    titulo:
      "Ocorrência de NORM em unidades de produção de petróleo FPSO: impactos e fatores de decisão para o destino da reciclagem após o descomissionamento",
    descricao:
      "A indústria brasileira de óleo e gás enfrenta um aumento nas atividades de descomissionamento de FPSOs, impulsionado pelo envelhecimento das unidades offshore e pelos investimentos previstos no setor. Este estudo analisa os desafios econômicos, ambientais, técnicos e de segurança associados ao processo, com ênfase na gestão de Materiais Radioativos de Ocorrência Natural (NORM). Embora normas internacionais estabeleçam diretrizes para a reciclagem segura de embarcações, a limitada capacidade dos estaleiros brasileiros para tratar FPSOs contaminados com NORM frequentemente leva à exportação dessas unidades, aumentando custos e incertezas. Conclui-se que é necessário ampliar a infraestrutura e aprimorar as técnicas de processamento no Brasil para garantir uma gestão sustentável e segura do descomissionamento dessas instalações.",
    categoria: "Engenharia",
    autores: ["Guilherme Coltri Peres Ramos", "Newton Narciso Pereira"],
    ano: 2025,
    url: "https://doi.org/10.1007/s40868-025-00163-2",
  },
  {
    id: 13,
    titulo:
      "Vitrificação de resíduos perigosos da reciclagem de navios: soluções de economia circular para amianto e fibras vítreas sintéticas",
    descricao:
      "Este estudo investiga a reciclagem de materiais perigosos gerados durante o desmantelamento de embarcações, com foco nas fibras vítreas sintéticas (SVFs) e no amianto. A pesquisa propõe a incorporação desses materiais em uma matriz vítrea, por meio do processo de vitrificação com pentóxido de nióbio (Nb₂O₅), para produzir coprodutos seguros e reutilizáveis. Análises de amostras coletadas em embarcações e plataformas offshore em processo de reciclagem no Brasil confirmaram a presença de SVFs, enquanto o amianto não foi identificado. Os materiais obtidos apresentaram estrutura amorfa e propriedades térmicas compatíveis com vidros, demonstrando o potencial da vitrificação para transformar resíduos perigosos em produtos de valor agregado, contribuindo para a reciclagem sustentável de embarcações e para o fortalecimento da economia circular.",
    categoria: "Engenharia",
    autores: [
      "Newton Narciso Pereira",
      "Denise de Castro Bertagnolli",
      "Ladário da Silva",
      "Eliel Eleutério Faria",
      "José Mauro Moraes Junior",
      "Munique Eva Paiva de Araujo de Monteiro Barros",
      "Tainara Alves Miranda",
      "Eduardo de Oliveira Lima",
      "Vitor Duarte da Silva Almeida",
    ],
    ano: 2025,
    url: "https://link.springer.com/article/10.1007/s11356-025-36213-w?utm_source=researchgate.net&utm_medium=article",
  },
  {
    id: 14,
    titulo: "Mapeamento de práticas sustentáveis na reciclagem de navios",
    descricao:
      "Este estudo analisa a indústria de reciclagem de embarcações, com ênfase na crescente demanda por desmantelamento de navios em fim de vida útil, especialmente em países em desenvolvimento. A pesquisa, de caráter qualitativo e exploratório baseada em revisão da literatura, tem como objetivo identificar as melhores práticas para o processo de desmantelamento. Os resultados apontam desafios relacionados à gestão, ao meio ambiente e à saúde e segurança ocupacional, destacando a deficiência na comunicação entre as partes interessadas, a poluição da água e os acidentes de trabalho. Como recomendações, propõem-se o aprimoramento da comunicação, a adoção de tecnologias mais sustentáveis e o fortalecimento das ações de capacitação e do uso de equipamentos de proteção individual. Conclui-se que a implementação de práticas mais seguras e sustentáveis representa um avanço fundamental para o desenvolvimento da indústria de reciclagem naval.",
    categoria: "Engenharia",
    autores: [
      "Camilla Aparecida Maciel da Silveira",
      "Denise de Castro Bertagnolli",
      "Newton Narciso Pereira",
      "Prisila da Cunha Jacomé Vidal",
      "José Augusto de Oliveira",
    ],
    ano: 2025,
    url: "https://link.springer.com/article/10.1007/s40868-024-00150-z",
  },
  {
    id: 15,
    titulo:
      "Reciclagem de navios como estratégia de sustentabilidade e desenvolvimento econômico no setor marítimo brasileiro, com foco na implementação de uma unidade no Porto do Açu",
    descricao:
      "O descomissionamento no setor de óleo e gás engloba a desativação definitiva de instalações, o abandono de poços, a remoção de estruturas, a destinação adequada de materiais e a recuperação ambiental. O Brasil ocupa a terceira posição mundial em potencial de descomissionamento, com investimentos estimados em R$ 25 bilhões, concentrados principalmente na Bacia de Campos. Até 2029, a Petrobras prevê o descomissionamento de diversas unidades offshore, reforçando o caráter estratégico dessa atividade para a indústria naval, com potencial para gerar empregos, promover inovação tecnológica e impulsionar a reciclagem sustentável e o gerenciamento adequado de resíduos. Entretanto, a maior parte da reciclagem mundial de embarcações ainda ocorre em países do Sul da Ásia, evidenciando a necessidade de ampliar a capacidade nacional para o processamento sustentável dessas estruturas.",
    categoria: "Engenharia",
    autores: [
      "Caroline Alves Gonzaga",
      "Newton Narciso Pereira",
      "Camila Aparecida Maciel da Silveira",
    ],
    ano: 2025,
    url: "https://www.even3.com.br/anais/saepro2025-622279/1388471-reciclagem-de-navios-como-estrategia-de-sustentabilidade-e-desenvolvimento-economico-no-setor-maritimo-brasileir/",
  },
  {
    id: 16,
    titulo:
      "Protocolo para seleção de equipamentos de proteção individual (EPI) na reciclagem de navios e plataformas offshore",
    descricao:
      "A reciclagem de navios e plataformas offshore envolve a recuperação de materiais e componentes ao final da vida útil das estruturas, sendo uma atividade complexa que apresenta riscos ocupacionais, ambientais e operacionais. A adoção adequada de equipamentos de proteção individual (EPIs), aliada ao cumprimento de normas nacionais e internacionais, como a Convenção de Hong Kong e o Regulamento Europeu 1257/2013, é fundamental para garantir a segurança dos trabalhadores e a sustentabilidade do processo. Além disso, a gestão de materiais perigosos, a proteção ambiental e a capacitação técnica são fatores essenciais para uma reciclagem segura e eficiente. Diante dos elevados investimentos previstos em projetos de descomissionamento no Brasil, o fortalecimento da capacidade nacional para realizar essas operações de forma sustentável torna-se estratégico para o desenvolvimento da indústria.",
    categoria: "Engenharia",
    autores: ["Cássia Andréa Ruotolo Morano", "Newton Narciso Pereira"],
    ano: 2025,
    url: "https://www.even3.com.br/anais/saepro2025-622279/1416436-protocolo-para-selecao-de-equipamentos-de-protecao-individual-(epis)-na-reciclagem-de-navios-e-plataformas-offsh/",
  },
  {
    id: 17,
    titulo:
      "Ocorrência de NORM em unidades de produção de petróleo tipo FPSO: impactos e fatores decisórios para o destino de reciclagem após o descomissionamento",
    descricao:
      "A indústria brasileira de petróleo e gás enfrenta um aumento nas atividades de descomissionamento devido ao envelhecimento das unidades de produção offshore e aos investimentos planejados no setor. Este estudo analisa os aspectos econômicos, ambientais, técnicos e de segurança do descomissionamento de plataformas, com foco particular no impacto de Materiais Radioativos Naturais (NORM) na reciclagem de unidades offshore. Embora as regulamentações internacionais promovam a reciclagem segura e ambientalmente correta de navios, a capacidade limitada das instalações brasileiras para gerenciar estruturas contaminadas por NORM e a ausência de legislação nacional específica representam desafios significativos. O estudo avalia os potenciais destinos de reciclagem, a capacidade dos estaleiros de atender à demanda futura e a sustentabilidade das instalações de reciclagem disponíveis, destacando a necessidade de fortalecer a infraestrutura e o marco regulatório do Brasil para o gerenciamento seguro e sustentável de plataformas offshore descomissionadas.",
    categoria: "Engenharia",
    autores: ["Guilherme Coltri Peres Ramos", "Newton Narciso Pereira"],
    ano: 2024,
    url: "https://biblioteca.ibp.org.br/pt-BR/search/49627",
  },
  {
    id: 18,
    titulo:
      "O papel do Brasil na indústria da reciclagem naval: uma análise dos imbricamentos regulatórios e possíveis soluções",
    descricao:
      "Este estudo analisa os desafios regulatórios para o desenvolvimento da reciclagem verde de embarcações no Brasil diante do aumento previsto das atividades de descomissionamento de plataformas offshore. Com base em uma revisão bibliográfica e jurídica, a pesquisa destaca que a ausência de uma legislação nacional específica e a não adesão do Brasil às principais convenções internacionais geram insegurança jurídica e dificultam investimentos no setor. Além disso, a proibição da importação de resíduos perigosos prevista na Convenção da Basileia pode limitar a importação de embarcações destinadas à reciclagem, uma vez que esses materiais também são contemplados pela Convenção de Hong Kong. Conclui-se que a criação de um marco regulatório nacional ou a adesão aos padrões internacionais é essencial para viabilizar a reciclagem sustentável de embarcações e fortalecer a competitividade do Brasil nesse mercado.",
    categoria: "Engenharia",
    autores: [
      "Thales Pamplona Barrosos Meireles",
      "Denise de Castro Betagnolli",
      "Priscila da Cunha Jacomé Vidal",
      "Newton Narciso Pereira",
    ],
    ano: 2024,
    url: "https://biblioteca.ibp.org.br/pt-BR/search/49630",
  },
  {
    id: 19,
    titulo:
      "Crédito de carbono e seu potencial de alavancagem da indústria de descomissionamento de ativos offshore, visando à reciclagem de embarcações no Brasil",
    descricao:
      "Este estudo investiga a relação entre a reciclagem de plataformas offshore descomissionadas e a geração de créditos de carbono no contexto brasileiro. A pesquisa destaca que a reciclagem de embarcações favorece a reutilização do aço, contribuindo para a redução das emissões de gases de efeito estufa e para a produção de aço de menor impacto ambiental. Por meio de uma análise comparativa da reciclagem da plataforma P-32 no Brasil em relação ao envio da unidade para reciclagem no exterior, o estudo demonstra que a realização da atividade em território nacional pode reduzir as emissões associadas ao transporte marítimo e ampliar os benefícios ambientais e econômicos da operação. Conclui-se que a integração entre descomissionamento, reciclagem e mercado de créditos de carbono representa uma oportunidade para fortalecer práticas sustentáveis e apoiar as metas de descarbonização da indústria de óleo e gás.",
    categoria: "Engenharia",
    autores: [
      "Newton Narciso Pereira",
      "André Gabriel Sochacsewski",
      "Guilherme Coltri Peres Ramos",
      "José Mauro Moraes Junior",
      "Guilherme Ciríaco Ribeiro",
    ],
    ano: 2024,
    url: "https://biblioteca.ibp.org.br/pt-BR/search/49717",
  },
];

export default pesquisasData;
