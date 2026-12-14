import MainTemplate from "@/components/MainTemplate/MainTemplate";
import Container from "@/components/ui/Container";
import ContentSwitcher from "@/components/ui/contentSwitcher/contentSwitcher";

// const aboutData = [
//   {
//     id: 0,
//     badge: "Badge Objeto",
//     title: "Origem Acadêmica",
//     text: "O CESS/UFF foi fundado como centro de pesquisa aplicada e inovação da Universidade Federal Fluminense",
//     image: "/assets/instituicao.png",
//   },
//   {
//     id: 1,
//     badge: "Badge Objeto",
//     title: "Expertise Multidisciplinar",
//     text: "Reúne especialistas de diversas áreas do conhecimento, incluindo Química, Administração, Direito, Biologia, Matemática, Física e Engenharias  como Elétrica, de Automação, Naval, Mecânica, de Produção, Metalúrgica, de Materiais e Civil.",
//     image: "/assets/instituicao.png",
//   },
//   {
//     id: 2,
//     badge: "Badge Objeto",
//     title: "Inovação Aplicada",
//     text: "Foco em soluções práticas para desafios reais de sustentabilidade e inovação.",
//     image: "/assets/instituicao.png",
//   },
//   {
//     id: 3,
//     badge: "Badge Objeto",
//     title: "Colaboração Estratégica",
//     text: "Colaboração com universidades, empresas e órgãos públicos em todo o Brasil.",
//     image: "/assets/instituicao.png",
//   },
// ];

// const blaData = [
//   {
//     id: 0,
//     icon: Target,
//     title: "Missão",
//     text: "Desenvolver pesquisa e soluções inovadoras que promovam a sustentabilidade dos sistemas marítimos e ambientais, contribuindo para o bem-estar da sociedade e das futuras gerações.",
//     image: "/assets/instituicao.png",
//   },
//   {
//     id: 1,
//     icon: Eye,
//     title: "Visão",
//     text: "Ser referência nacional e internacional em sistemas sustentáveis e soluções para os setores marítimo, portuário, industrial e energético.",
//     image: "/assets/instituicao.png",
//   },
//   {
//     id: 2,
//     icon: Award,
//     title: "Valores",
//     text: "Confiança;\nPalavra;\nResultado;\nÉtica;\nRespeito;\nExcelência;\nColaboração.",
//     image: "/assets/instituicao.png",
//   },
// ];

const sections = [
  {
    id: "overview",
    label: "Visão geral",
    content: <div>Conteúdo da visão geral.</div>,
  },
  {
    id: "mission",
    label: "Nossa missão",
    content: <div>Conteúdo da nossa missão.</div>,
  },
  {
    id: "history",
    label: "Nossa história",
    content: <div>Conteúdo da nossa história.</div>,
  },
];

export default function About() {
  return (
    <>
      <MainTemplate>
        <section>
          <Container className="flex flex-col gap-24 P-4 overflow-hidden">
            <ContentSwitcher items={sections} defaultActive="overview" />
          </Container>
        </section>
      </MainTemplate>
    </>
  );
}
