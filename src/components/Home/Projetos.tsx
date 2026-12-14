// RECONSTRUÍDO: este arquivo estava vazio/corrompido no RAR enviado.
// Mostra uma seleção de projetos na página inicial.
import { Link } from "react-router";

import projetosData from "@/components/Projetos/projetosData";
import Card from "@/components/Projetos/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Title from "@/components/ui/Title";
import { ROUTES } from "@/routes/paths";

const DESTAQUES = 3;

export default function Projetos() {
  const destaques = projetosData.slice(0, DESTAQUES);

  return (
    <section id="projetos" className="py-8">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <Badge title="Nossos projetos" />
          <Title as="h2">Projetos em destaque</Title>
          <p></p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destaques.map((project) => (
            <Card key={project.id} project={project} />
          ))}
        </div>

        <div className="flex justify-center">
          <Link to={ROUTES.projetos}>
            <Button variant="primary">Ver todos os projetos</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
