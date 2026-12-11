import { ROUTES } from "@/routes/paths";
import {
  ArrowRight,
  CalendarDays,
  Leaf,
  Microscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router";
import Container from "../ui/Container";

interface Feature {
  id: number;
  title: string;
  text: string;
  icon: LucideIcon;
  href?: string;
}

const features: Feature[] = [
  {
    id: 0,
    icon: Microscope,
    title: "Pesquisa Aplicada",
    text: "Desenvolvemos estudos e pesquisas que transformam conhecimento científico em alternativas práticas para demandas tecnológicas, operacionais e ambientais.",
    href: ROUTES.pesquisas,
  },
  {
    id: 1,
    icon: Leaf,
    title: "Sustentabilidade Integrada",
    text: "Integramos aspectos econômicos, ambientais e sociais na análise de sistemas, no desenvolvimento de projetos e na proposição de soluções sustentáveis.",
    href: ROUTES.projetos,
  },
  {
    id: 2,
    icon: Users,
    title: "Equipe Multidisciplinar",
    text: "Reunimos profissionais de diferentes formações e experiências, promovendo a colaboração e a integração de competências em projetos de diferentes complexidades.",
    href: ROUTES.time,
  },
  {
    id: 3,
    icon: CalendarDays,
    title: "Atuando desde 2016",
    text: "10 anos de atuação em pesquisa e inovação com impacto positivo.",
    href: ROUTES.sobre,
  },
];

export default function Features() {
  return (
    <div className="">
      <Container className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map(({ id, icon: Icon, title, text, href }) => (
          <article
            key={id}
            className="w-full  relative flex flex-col gap-6 overflow-hidden rounded-xl border border-zinc-300
             border-gray-100 bg-[#f7f7f7] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            {/* Indicador lateral */}
            <span className="absolute left-0 top-12 h-24 w-1.5 rounded-r-full bg-green-700 transition-all duration-300" />
            {/* Ícone */}
            <div className="flex flex-col items-start gap-2">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg border-1 border-black bg-white">
                <Icon
                  size={30}
                  strokeWidth={2.2}
                  className="text-black"
                  aria-hidden="true"
                />
              </div>
            </div>
            {/* Conteúdo */}
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold tracking-tight text-gray-950 ">
                {title}
              </h3>
              <p className="text-sm text-gray-500">{text}</p>
            </div>
            {/* Link */}
            <Link
              to={href ?? "#sobre"}
              className="flex items-center bg-green-700 p-2 px-4 rounded-md text-white w-fit mt-auto gap-2 hover:bg-green-800 group"
            >
              Saiba mais
              <ArrowRight
                size={22}
                className="text-white transition-transform duration-300 group-hover:translate-x-2"
                aria-hidden="true"
              />
            </Link>
          </article>
        ))}
      </Container>
    </div>
  );
}
