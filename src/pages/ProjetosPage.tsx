import { useEffect, useRef } from "react";

import MainTemplate from "@/components/MainTemplate/MainTemplate";
import useProjetos from "@/components/Projetos/hook/useProjetos";
import Card from "@/components/Projetos/ui/Card";
import Badge from "@/components/ui/Badge";
import Container from "@/components/ui/Container";
import SearchField from "@/components/ui/SearchField";

export default function Projetos() {
  const {
    setSearch,
    categoria,
    setCategoria,
    categorias,
    projetosPaginados,
    paginaAtual,
    totalPaginas,
    mudarPagina,
  } = useProjetos();

  const cardsRef = useRef<HTMLDivElement>(null);

  // Rolagem ao trocar de página
  useEffect(() => {
    cardsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [paginaAtual]);

  return (
    <MainTemplate>
      <Container>
        <Badge title="Nossos Projetos" />
        <p style={{ maxWidth: "600px" }}>
          Desenvolvemos projetos que conectam ciência, engenharia e tecnologia
          para enfrentar desafios de diferentes setores. Por meio de parcerias
          institucionais e empresariais, transformamos demandas em estudos,
          metodologias e soluções tecnológicas, buscando resultados consistentes
          e sustentáveis.
        </p>
        <div ref={cardsRef} className="scroll-mt-4">
          <SearchField
            badge="Nossos projetos"
            placeholder="Buscar projetos..."
            ariaLabel="Buscar projetos"
            onSearchChange={setSearch}
            filters={[
              {
                id: "categoria",
                label: "Categoria",
                value: categoria,
                onChange: setCategoria,
                options: categorias,
              },
            ]}
            contentClassName="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {projetosPaginados.length > 0 ? (
              projetosPaginados.map((item) => (
                <Card key={item.id} project={item} />
              ))
            ) : (
              <p className="col-span-full py-8 text-center text-gray-500">
                Nenhum projeto encontrado.
              </p>
            )}
          </SearchField>
        </div>
        {/* Paginação */}
        {totalPaginas > 1 && (
          <nav
            aria-label="Paginação de projetos"
            className="flex items-center justify-center gap-2 py-8"
          >
            <button
              onClick={() => mudarPagina(paginaAtual - 1)}
              disabled={paginaAtual === 1}
              className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Página anterior"
            >
              Anterior
            </button>
            {Array.from({ length: totalPaginas }, (_, index) => index + 1).map(
              (pagina) => (
                <button
                  key={pagina}
                  onClick={() => mudarPagina(pagina)}
                  aria-current={paginaAtual === pagina ? "page" : undefined}
                  className={`h-9 min-w-9 cursor-pointer rounded-lg px-3 text-sm transition-colors ${
                    paginaAtual === pagina
                      ? "border-1 border-green-800 bg-green-800 text-white"
                      : "border hover:bg-green-100"
                  }`}
                >
                  {pagina}
                </button>
              ),
            )}
            <button
              onClick={() => mudarPagina(paginaAtual + 1)}
              disabled={paginaAtual === totalPaginas}
              className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Próxima página"
            >
              Próxima
            </button>
          </nav>
        )}
      </Container>
    </MainTemplate>
  );
}
