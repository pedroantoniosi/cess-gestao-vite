import MainTemplate from "@/components/MainTemplate/MainTemplate";
import Card from "@/components/Sobre/ui/Card";
import Badge from "@/components/ui/Badge";
import Container from "@/components/ui/Container";

const aboutData = [
  {
    id: 0,
    badge: "Badge Objeto",
    title: "Origem Acadêmica",
    text: "O CESS/UFF foi fundado como centro de pesquisa aplicada e inovação da Universidade Federal Fluminense",
    image: "/assets/instituicao.png",
  },
  {
    id: 1,
    badge: "Badge Objeto",
    title: "Expertise Multidisciplinar",
    text: "Reúne especialistas de diversas áreas do conhecimento, incluindo Química, Administração, Direito, Biologia, Matemática, Física e Engenharias  como Elétrica, de Automação, Naval, Mecânica, de Produção, Metalúrgica, de Materiais e Civil.",
    image: "/assets/instituicao.png",
  },
  {
    id: 2,
    badge: "Badge Objeto",
    title: "Inovação Aplicada",
    text: "Foco em soluções práticas para desafios reais de sustentabilidade e inovação.",
    image: "/assets/instituicao.png",
  },
  {
    id: 3,
    badge: "Badge Objeto",
    title: "Colaboração Estratégica",
    text: "Colaboração com universidades, empresas e órgãos públicos em todo o Brasil.",
    image: "/assets/instituicao.png",
  },
];

import { Award, Eye, Target } from "lucide-react";

const blaData = [
  {
    id: 0,
    icon: Target,
    title: "Missão",
    text: "Desenvolver pesquisa e soluções inovadoras que promovam a sustentabilidade dos sistemas marítimos e ambientais, contribuindo para o bem-estar da sociedade e das futuras gerações.",
    image: "/assets/instituicao.png",
  },
  {
    id: 1,
    icon: Eye,
    title: "Visão",
    text: "Ser referência nacional e internacional em sistemas sustentáveis e soluções para os setores marítimo, portuário, industrial e energético.",
    image: "/assets/instituicao.png",
  },
  {
    id: 2,
    icon: Award,
    title: "Valores",
    text: "Confiança;\nPalavra;\nResultado;\nÉtica;\nRespeito;\nExcelência;\nColaboração.",
    image: "/assets/instituicao.png",
  },
];

export default function About() {
  return (
    <>
      <MainTemplate>
        <section>
          <Container className="flex flex-col gap-24 P-4 overflow-hidden">
            {aboutData.map((item) => (
              <article
                key={item.id}
                className="flex flex-col md:flex-row justify-between gap-8 items-center even:md:flex-row-reverse"
              >
                <div className="flex flex-col gap-4">
                  <Badge title={item.title} />
                  <p className="max-w-100">{item.text}</p>
                </div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-w-170 w-full rounded-2xl"
                />
              </article>
            ))}
            <div className="grid md:grid-cols-3 gap-8">
              {blaData.map((item) => (
                <Card key={item.id} item={item} />
              ))}
            </div>
          </Container>
        </section>
      </MainTemplate>
    </>
  );
}
