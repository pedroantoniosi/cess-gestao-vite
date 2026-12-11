import MainTemplate from "@/components/MainTemplate/MainTemplate";
import FormCard from "@/components/ui/FormCard";
import Header from "@/components/ui/Header";
import { PageItem, Pagination } from "@/components/ui/Pagination";

import Idiomas from "@/components/TrabalheConosco/etapas/Idiomas";

import AreaProfissional from "@/components/TrabalheConosco/etapas/AreaProfissional";
import DadosPessoais from "@/components/TrabalheConosco/etapas/DadosPessoais";
import Disponibilidade from "@/components/TrabalheConosco/etapas/Disponibilidade";
import Experiencia from "@/components/TrabalheConosco/etapas/Experiencia";
import Formacao from "@/components/TrabalheConosco/etapas/Formacao";
import InformacoesComplementares from "@/components/TrabalheConosco/etapas/InformacoesComplemetares";
import { useTrabalheConosco } from "@/components/TrabalheConosco/hooks/useTrabalheConosco";

export default function TrabalheConosco() {
  const {
    dadosPessoais,
    areaProfissional,
    formacao,
    idiomas,
    disponibilidade,
    experiencia,
    informacoesComplementares,
    validarEtapa1,
    validarEtapa2,
    validarEtapa3,
    validarEtapa4,
    validarEtapa5,
    validarEtapa6,
    validarEtapa7,
    finalizarCandidatura,
  } = useTrabalheConosco();

  return (
    <MainTemplate>
      <section className="flex w-full flex-col items-center pb-5">
        <div className="flex w-full max-w-300 flex-col items-center">
          <Header
            categoria="Trabalhe Conosco"
            titulo="Seu talento impulsiona o futuro."
            subtitulo="Faça parte do CESS/UFF e contribua para projetos de tecnologia, pesquisa e inovação no setor marítimo e offshore."
          />

          <FormCard>
            <Pagination
              finishLabel="Finalizar Candidatura"
              onFinish={finalizarCandidatura}
            >
              <PageItem
                title="Dados Pessoais e Localização"
                description="Comece sua jornada com o CESS/UFF. Preencha seus dados pessoais para que possamos conhecer você e dar continuidade à sua candidatura."
                onValidate={validarEtapa1}
              >
                <DadosPessoais {...dadosPessoais} />
              </PageItem>

              <PageItem
                title="Área de Interesse Profissional"
                description="Quais áreas despertam seu interesse e como você pode contribuir com o CESS/UFF?"
                onValidate={validarEtapa2}
              >
                <AreaProfissional {...areaProfissional} />
              </PageItem>

              <PageItem
                title="Formação"
                description="Adicione uma ou mais formações acadêmicas ou cursos."
                onValidate={validarEtapa3}
              >
                <Formacao {...formacao} />
              </PageItem>

              <PageItem
                title="Experiência Profissional e Acadêmica"
                description="Quando houver experiência, selecione a faixa de tempo correspondente."
                onValidate={validarEtapa4}
              >
                <Experiencia {...experiencia} />
              </PageItem>

              <PageItem
                title="Idiomas"
                description="Informe livremente o idioma e o nível de proficiência por habilidade."
                onValidate={validarEtapa5}
              >
                <Idiomas {...idiomas} />
              </PageItem>
              <PageItem
                title="Disponibilidade e Modalidade"
                description="Disponibilidade para trabalho."
                onValidate={validarEtapa6}
              >
                <Disponibilidade {...disponibilidade} />
              </PageItem>
              <PageItem
                title="Informações Complementares"
                description="Compartilhe informações adicionais sobre seu perfil."
                onValidate={validarEtapa7}
              >
                <InformacoesComplementares {...informacoesComplementares} />
              </PageItem>
            </Pagination>
          </FormCard>
        </div>
      </section>
    </MainTemplate>
  );
}
