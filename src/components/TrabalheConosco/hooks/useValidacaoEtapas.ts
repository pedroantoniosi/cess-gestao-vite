export interface DadosPessoais {
  nome: string;
  telefone: string;
  nascimento: string;
  email: string;
  uf: string;
  municipio: string;
  pcd: string;
  descricaoPcd: string;
}

export interface AreaProfissional {
  funcoes: string[];
  especialidade: string;
}

export interface Formacao {
  tipo: string;
  situacao: string;
  curso: string;
  instituicao: string;
  anoInicio: string;
  anoConclusao: string;
}

export interface Idioma {
  idioma: string;
  leitura: string;
  escuta: string;
  conversacao: string;
}

export interface Disponibilidade {
  modalidade: string[];
  vinculo: string[];
}

export interface InformacoesComplementares {
  linkedin: string;
  lattes: string;
  github: string;
  curriculo: File | null;
  outrasInformacoes: string;
  aceitouLGPD: boolean;
}

interface ValidacaoEtapasProps {
  dados: DadosPessoais;
  funcoes: string[];
  formacoes: Formacao[];
  modalidade: string[];
  vinculo: string[];
}

export function useValidacaoEtapas({
  dados,
  funcoes,
  formacoes,
  modalidade,
  vinculo,
}: ValidacaoEtapasProps) {

  // Etapa 1 — Dados pessoais
  function validarEtapa1() {
    if (
      !dados.nome.trim() ||
      !dados.telefone.trim() ||
      !dados.nascimento ||
      !dados.email.trim() ||
      !dados.uf ||
      !dados.municipio ||
      !dados.pcd ||
      (dados.pcd === "sim" && !dados.descricaoPcd.trim())
    ) {
      alert("Preencha todos os campos obrigatórios antes de prosseguir.");
      return false;
    }

    return true;
  }

  // Etapa 2 — Área profissional
  function validarEtapa2() {
    if (funcoes.length === 0) {
      alert(
        "Selecione pelo menos uma função de interesse antes de prosseguir."
      );
      return false;
    }

    return true;
  }

  // Validação individual da formação
  function validarFormacao(formacao: Formacao) {
    return Boolean(
      formacao.tipo.trim() &&
      formacao.situacao.trim() &&
      formacao.curso.trim() &&
      formacao.instituicao.trim() &&
      formacao.anoInicio.trim() &&
      formacao.anoConclusao.trim()
    );
  }

  // Etapa 3 — Formação
  function validarEtapa3() {
    const possuiFormacaoValida = formacoes.some(
      validarFormacao
    );

    if (!possuiFormacaoValida) {
      alert("Preencha todos os campos da formação.");
      return false;
    }

    return true;
  }

  // Etapa 4 — Experiência
  function validarEtapa4() {
    return true;
  }


  // Etapa 6 — Disponibilidade
  function validarEtapa6() {
    if (
      modalidade.length === 0 ||
      vinculo.length === 0
    ) {
      alert(
        "Selecione pelo menos uma modalidade de trabalho e uma pretensão de vínculo."
      );
      return false;
    }

    return true;
  }

  return {
    validarEtapa1,
    validarEtapa2,
    validarEtapa3,
    validarEtapa4,
    validarEtapa6,
    validarFormacao,
  };
}