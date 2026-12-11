import { Link } from "react-router";
import { ROUTES } from "@/routes/paths";
import { Handshake } from "lucide-react";
import Button from "./Button";
import Container from "./Container";
import Title from "./Title";

export default function CallToAction() {
  return (
    <section className="py-8 px-2">
      <Container
        className="grid md:grid-cols-2 gap-8 items-center bg-green-950 
      text-white p-8 md:p-16 rounded-4xl bg-[url('/assets/sustentabilidade.jpg')] bg-cover bg-center"
      >
        {/* Icone */}
        <div className="flex justify-center items-center">
          <Handshake
            className="w-30 h-30  md:w-50 md:h-50 lg:w-60 lg:h-60"
            strokeWidth={1.5}
          />
        </div>
        {/* Chamada de Ação */}
        <div className="flex flex-col gap-6">
          <Title color="white">
            Transformando pesquisa em soluções sustentáveis
          </Title>
          <p className="text-zinc-200 text-xs md:text-lg">
            Quer desenvolver uma parceria ou fazer parte da nossa equipe?
            Conheça nossas iniciativas e descubra como podemos construir
            soluções sustentáveis juntos.
          </p>
          {/* Botões de Link */}
          <div className="flex  gap-6">
            <Link to={ROUTES.contato}>
              <Button variant="white">Entre em Contato</Button>
            </Link>
            <Link to={ROUTES.trabalheConosco}>
              <Button variant="white">Trabalhe Conosco</Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
