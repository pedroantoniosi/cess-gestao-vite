import { ROUTES } from "@/routes/paths";
import { Link } from "react-router";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function Hero() {
  return (
    <>
      <section
        className="relative min-h-[93svh] flex items-center bg-[url('/assets/home/banner-mobile.png')]
       md:bg-[url('/assets/home/banner.png')] bg-cover bg-center bg-no-repeat"
      >
        <Container className="flex flex-col gap-4">
          <Badge
            title="Centro de Estudos para Sistemas Sustentáveis"
            variant="accent"
          />
          <h2 className="text-6xl md:text-8xl font-black text-red text-white">
            CESS/UFF
          </h2>
          <p className="max-w-150 text-zinc-300">
            Desde 2016, desenvolvemos pesquisas aplicadas, projetos de inovação
            e soluções tecnológicas para sistemas sustentáveis, integrando
            conhecimento científico e engenharia para enfrentar desafios reais e
            gerar valor para a sociedade.
          </p>
          <div className="flex">
            <Link to={ROUTES.sobre}>
              <Button variant="white">Conheça Nossa História</Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
