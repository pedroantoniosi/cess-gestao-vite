import Badge from "../ui/Badge";
import Container from "../ui/Container";
import Title from "../ui/Title";

export default function Institution() {
  return (
    <section>
      <Container className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center">
        {/* Imagem */}

        <div className="w-full">
          <img
            src="/assets/instituicao.png"
            alt="Instituição CESS/UFF"
            className="w-full h-auto object-cover rounded-2xl shadow-2xl"
          />
        </div>

        {/* Conteúdo */}

        <div className="flex flex-col gap-4 sm:gap-5 w-full">
          <Badge title="Nossa Missão" />

          <Title as="h2">
            Transformando conhecimento em soluções para a sociedade
          </Title>

          <p className="text-zinc-800 text-sm sm:text-base leading-relaxed max-w-2xl">
            O CESS/UFF tem atuado no desenvolvimento de projetos de pesquisa,
            inovação e extensão, reunindo equipes multidisciplinares para
            aplicar conhecimento científico e tecnológico na resolução de
            desafios reais.
          </p>
        </div>
      </Container>
    </section>
  );
}
