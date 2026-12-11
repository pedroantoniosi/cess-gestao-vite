import Button from "../ui/Button";
import Container from "../ui/Container";
import Globe from "../ui/Globe";
import ScrollHighlight from "../ui/ScrollHighlight";
import Title from "../ui/Title";

const aboutData = [
  {
    id: 1,
    title: "Pesquisa e Desenvolvimento Sustentável",
    text: "O CESS/UFF desenvolve pesquisas e projetos tecnológicos voltados à sustentabilidade econômica, ambiental e social.",
    image: "/assets/instituicao.png",
  },
  {
    id: 2,
    title: "Oportunidades para um Futuro Sustentável",
    text: "Identificamos oportunidades para gerar valor à sociedade e preservar recursos para as futuras gerações.",
    image: "/assets/instituicao.png",
  },
  {
    id: 3,
    title: "Progresso e Bem-Estar Socioambiental",
    text: "Promovemos o progresso sustentável por meio da melhoria dos sistemas humanos e do bem-estar dos ecossistemas.",
    image: "/assets/instituicao.png",
  },
];

export default function About() {
  return (
    <section>
      <ScrollHighlight count={aboutData.length}>
        {(activeIndex) => (
          <Container className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="w-full h-100 md:h-150">
              <Globe className="w-full h-full" />
            </div>

            <div className="flex flex-col gap-4">
              {aboutData.map((item, index) => {
                const isActive = index === activeIndex;

                return (
                  <article
                    key={item.id}
                    data-active={isActive}
                    className={`w-full flex justify-between items-center p-4 rounded-2xl border
                      transition-all duration-500 ease-out motion-reduce:transition-none
                      ${
                        isActive
                          ? "bg-green-900 border-green-950 shadow-lg scale-[1.05]"
                          : "bg-white border-neutral-200 shadow-sm/10 scale-100"
                      }`}
                  >
                    <div>
                      <Title
                        as="h2"
                        className={`${isActive ? "text-white mb-2" : ""}`}
                      >
                        {item.title}
                      </Title>

                      <p
                        className={`max-w-100 mb-4 transition-colors duration-500 ${
                          isActive ? "text-zinc-200" : "text-zinc-800"
                        }`}
                      >
                        {item.text}
                      </p>

                      <Button variant={isActive ? "white" : "primary"}>
                        Saiba Mais
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        )}
      </ScrollHighlight>
    </section>
  );
}
