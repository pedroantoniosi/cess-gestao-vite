import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { useForm } from "react-hook-form";

import {
  useValidacaoEtapas,
  type Formacao,
  type Idioma,
  type DadosPessoais,
  type AreaProfissional,
  type Disponibilidade,
  type InformacoesComplementares,
} from "./useValidacaoEtapas";

const dadosPessoaisInicial: DadosPessoais = {
  nome: "",
  telefone: "",
  nascimento: "",
  email: "",
  uf: "",
  municipio: "",
  pcd: "",
  descricaoPcd: "",
};

const areaProfissionalInicial: AreaProfissional = {
  funcoes: [],
  especialidade: "",
};

const formacaoInicial: Formacao = {
  tipo: "",
  situacao: "",
  curso: "",
  instituicao: "",
  anoInicio: "",
  anoConclusao: "",
};

const idiomaInicial: Idioma = {
  idioma: "",
  leitura: "",
  escuta: "",
  conversacao: "",
};

const informacoesComplementaresInicial: InformacoesComplementares = {
  linkedin: "",
  lattes: "",
  github: "",
  curriculo: null,
  outrasInformacoes: "",
  aceitouLGPD: false,
};

const disponibilidadeInicial: Disponibilidade = {
  modalidade: [],
  vinculo: [],
};

export function useTrabalheConosco() {

  const { pathname } = useLocation();

  // ========================================
  // ETAPA 1 — DADOS PESSOAIS
  // ========================================

  const dadosPessoaisForm = useForm<DadosPessoais>({
    defaultValues: dadosPessoaisInicial,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const { reset: resetDadosPessoais } = dadosPessoaisForm;

  useEffect(() => {
    resetDadosPessoais(dadosPessoaisInicial);
  }, [pathname, resetDadosPessoais]);

  const {
    nome,
    telefone,
    nascimento,
    email,
    uf,
    municipio,
    pcd,
    descricaoPcd,
  } = dadosPessoaisForm.watch();

  

  // ========================================
  // ETAPA 2 — ÁREA PROFISSIONAL
  // ========================================

  

  const areaProfissionalForm = useForm<AreaProfissional>({
    defaultValues: areaProfissionalInicial,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const {
    funcoes,
    especialidade,
  } = areaProfissionalForm.watch();

  const { reset: resetAreaProfissional } = areaProfissionalForm;

  useEffect(() => {
    resetAreaProfissional(areaProfissionalInicial);
  }, [pathname, resetAreaProfissional]);

  // ========================================
  // ETAPA 3 — FORMAÇÃO
  // ========================================

const [formacoes, setFormacoes] = useState<Formacao[]>([]);

const formacaoForm = useForm<Formacao>({
  defaultValues: formacaoInicial,
  mode: "onSubmit",
  reValidateMode: "onChange",
});

const { reset: resetFormacao } = formacaoForm;

useEffect(() => {
  resetFormacao(formacaoInicial);
  setFormacoes([]);
}, [pathname, resetFormacao]);

  // ========================================
  // ETAPA 4 — EXPERIÊNCIA
  // ========================================

  const [experienciaProfissional, setExperienciaProfissional] =
    useState("nao-possui");

  const [experienciaPesquisa, setExperienciaPesquisa] =
    useState("nao-possui");

  const [experienciaDocencia, setExperienciaDocencia] =
    useState("nao-possui");

  // ========================================
  // ETAPA 5 — IDIOMAS
  // ========================================

  const [idiomas, setIdiomas] = useState<Idioma[]>([]);

  const {
  control,
  watch,
  setValue,
  getValues,
  handleSubmit,
  reset,
  clearErrors,
  formState: { errors },
} = useForm<Idioma>({
  defaultValues: idiomaInicial,
  mode: "onSubmit",
  reValidateMode: "onChange",
});

  const idiomaAtual = watch();

  // ========================================
  // ETAPA 6 — DISPONIBILIDADE
  // ========================================

const disponibilidadeForm = useForm<Disponibilidade>({
  defaultValues: disponibilidadeInicial,
  mode: "onSubmit",
  reValidateMode: "onChange",
});

const { modalidade, vinculo } = disponibilidadeForm.watch();

const { reset: resetDisponibilidade } = disponibilidadeForm;

useEffect(() => {
  resetDisponibilidade(disponibilidadeInicial);
}, [pathname, resetDisponibilidade]);

  // ========================================
  // ETAPA 7 — INFORMAÇÕES COMPLEMENTARES
  // ========================================

const informacoesComplementaresForm = useForm<InformacoesComplementares>({
  defaultValues: informacoesComplementaresInicial,
  mode: "onSubmit",
  reValidateMode: "onChange",
});

const {
  linkedin,
  lattes,
  github,
  curriculo,
  outrasInformacoes,
  aceitouLGPD,
} = informacoesComplementaresForm.watch();

const { reset: resetInformacoesComplementares } =
  informacoesComplementaresForm;

useEffect(() => {
  resetInformacoesComplementares(informacoesComplementaresInicial);
}, [pathname, resetInformacoesComplementares]);

  // ========================================
  // VALIDAÇÕES
  // ========================================

  const {
    validarEtapa4,
  } = useValidacaoEtapas({
    dados: {
      nome,
      telefone,
      nascimento,
      email,
      uf,
      municipio,
      pcd,
      descricaoPcd,
    },
    funcoes,
    formacoes,
    modalidade,
    vinculo,
  });

  // ========================================
  // FUNÇÕES — DADOS PESSOAIS
  // ========================================

  async function validarEtapa1() {
    if (dadosPessoaisForm.getValues("pcd") !== "sim") {
      dadosPessoaisForm.clearErrors("descricaoPcd");
    }

    let isValid = false;

    await dadosPessoaisForm.handleSubmit(() => {
      isValid = true;
    })();

    return isValid;
  }

  // ========================================
  // FUNÇÕES — ÁREA PROFISSIONAL
  // ========================================

  async function validarEtapa2() {
  let isValid = false;

  await areaProfissionalForm.handleSubmit(() => {
    isValid = true;
  })();

  return isValid;
}

  // ========================================
  // FUNÇÕES — FORMAÇÃO
  // ========================================

  async function adicionarFormacao() {
    let isValid = false;

    await formacaoForm.handleSubmit((valores) => {
      setFormacoes((atuais) => [
        ...atuais,
        { ...valores },
      ]);

      isValid = true;
    })();

    if (isValid) {
      formacaoForm.reset(formacaoInicial);
    }

    return isValid;
  }
  
  async function validarEtapa3() {
  const valores = formacaoForm.getValues();

  const formularioVazio = Object.values(valores).every(
    (valor) => valor.trim() === ""
  );

  if (formacoes.length > 0 && formularioVazio) {
    formacaoForm.clearErrors();
    return true;
  }

  return await adicionarFormacao();
  }

  function removerFormacao(indexParaRemover: number) {
    setFormacoes((atuais) =>
      atuais.filter(
        (_, index) => index !== indexParaRemover
      ),
    );
  }

  // ========================================
  // FUNÇÕES — IDIOMAS
  // ========================================

  function atualizarIdioma(
    campo: keyof Idioma,
    valor: string,
  ) {
    setValue(campo, valor, {
      shouldDirty: true,
      shouldValidate: !!errors[campo],
    });
  }

  async function adicionarIdioma() {
  let isValid = false;

  await handleSubmit((valores) => {
    setIdiomas((atuais) => [
      ...atuais,
      { ...valores },
    ]);

    isValid = true;
  })();

  if (isValid) {
    reset(idiomaInicial);
  }

  return isValid;
  }

  async function validarEtapa5() {
  const valores = getValues();

  const formularioVazio = Object.values(valores).every(
    (valor) => valor.trim() === "",
  );

  if (formularioVazio) {
    clearErrors();
    return true;
  }

  return await adicionarIdioma();
  }

  function removerIdioma(indexParaRemover: number) {
    setIdiomas((atuais) =>
      atuais.filter(
        (_, index) => index !== indexParaRemover,
      ),
    );
  }

  // ========================================
  // FUNÇÕES — DISPONIBILIDADE
  // ========================================

  async function validarEtapa6() {
    let isValid = false;

    await disponibilidadeForm.handleSubmit(() => {
      isValid = true;
    })();

    return isValid;
  }

  // ========================================
  // FUNÇÕES — Info. Complementares
  // ========================================

  async function validarEtapa7() {
  let isValid = false;

  await informacoesComplementaresForm.handleSubmit(() => {
    isValid = true;
  })();

  return isValid;
}

  // ========================================
  // FUNÇÕES — FINALIZAR CANDIDATURA
  // ========================================

  function finalizarCandidatura() {
    const candidatura = {
      dadosPessoais: {
        nome,
        telefone,
        nascimento,
        email,
        uf,
        municipio,
        pcd,
        descricaoPcd: pcd === "sim" ? descricaoPcd : "",
      },

      areaProfissional: {
        funcoes,
        especialidade,
      },

      formacoes,

      experiencia: {
        experienciaProfissional,
        experienciaPesquisa,
        experienciaDocencia,
      },

      idiomas,

      disponibilidade: {
        modalidade,
        vinculo,
      },

      informacoesComplementares: {
        linkedin,
        lattes,
        github,
        outrasInformacoes,
        aceitouLGPD,
      },
    };

    const formData = new FormData();

    formData.append(
      "candidatura",
      JSON.stringify(candidatura)
    );

    if (curriculo) {
      formData.append("curriculo", curriculo);
    }

    return formData;
  }

  // ========================================
  // RETORNO DO HOOK
  // ========================================

  return {

    // Etapa 1
    dadosPessoais: {
      control: dadosPessoaisForm.control,
    },

    // Etapa 2
    areaProfissional: {
      control: areaProfissionalForm.control,
    },

    // Etapa 3
    formacao: {
    formacoes,
    control: formacaoForm.control,
    adicionarFormacao,
    removerFormacao,
  },

    // Etapa 4
    experiencia: {
      experienciaProfissional,
      setExperienciaProfissional,
      experienciaPesquisa,
      setExperienciaPesquisa,
      experienciaDocencia,
      setExperienciaDocencia,
    },

    // Etapa 5
    idiomas: {
      idiomas,
      idiomaAtual,
      atualizarIdioma,
      adicionarIdioma,
      removerIdioma,
      control,
      errors,
    },

    // Etapa 6
    disponibilidade: {
      control: disponibilidadeForm.control,
    },

    // Etapa 7
    informacoesComplementares: {
      control: informacoesComplementaresForm.control,
    },

    // Validações
    validarEtapa1,
    validarEtapa2,
    validarEtapa3,
    validarEtapa4,
    validarEtapa5,
    validarEtapa6,
    validarEtapa7,

    // Finalização
    finalizarCandidatura,
  };
}