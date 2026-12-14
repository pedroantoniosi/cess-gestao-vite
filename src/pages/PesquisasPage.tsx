import MainTemplate from "@/components/MainTemplate/MainTemplate";
import usePesquisas from "@/components/Pesquisas/hook/usePesquisas";
import Card from "@/components/Pesquisas/ui/Card";
import Badge from "@/components/ui/Badge";
import Container from "@/components/ui/Container";
import SearchField from "@/components/ui/SearchField";
import { useEffect, useRef } from "react";

export default function Pesquisas() {
  const {
    setSearch,
    categoria,
    setCategoria,
    categorias,
    pesquisasPaginadas,
    paginaAtual,
    totalPaginas,
    mudarPagina,
  } = usePesquisas();

  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    cardsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [paginaAtual]);

  return (
    <MainTemplate>
      <Container>
        <Badge title="Nossas Pesquisas" />
        <p style={{ maxWidth: "600px" }}>
          Desenvolvemos pesquisas aplicadas que integram engenharia, tecnologia
          e sustentabilidade para investigar desafios, aprimorar processos e
          propor soluções inovadoras.
          <br /> Nossa atuação contempla diferentes campos de conhecimento e
          aplicações, conectando investigação científica às necessidades da
          sociedade e dos setores produtivos.
        </p>
        <div ref={cardsRef} className="scroll-mt-4">
          <SearchField
            badge="Pesquisas científicas"
            placeholder="Buscar pesquisas..."
            ariaLabel="Buscar pesquisas"
            onSearchChange={setSearch}
            filters={[
              {
                id: "categoria",
                label: "Área de conhecimento",
                value: categoria,
                onChange: setCategoria,
                options: categorias,
              },
            ]}
            contentClassName="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {pesquisasPaginadas.length > 0 ? (
              pesquisasPaginadas.map((item) => (
                <Card key={item.id} item={item} />
              ))
            ) : (
              <p className="col-span-full py-8 text-center text-gray-500">
                Nenhuma pesquisa encontrada.
              </p>
            )}
          </SearchField>
        </div>
        {/* Paginação */}
        {totalPaginas > 1 && (
          <nav
            aria-label="Paginação de pesquisas"
            className="flex items-center justify-center gap-2 py-8"
          >
            <button
              onClick={() => mudarPagina(paginaAtual - 1)}
              disabled={paginaAtual === 1}
              className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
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
                  className={`h-9 min-w-9 rounded-lg px-3 text-sm transition-colors cursor-pointer ${
                    paginaAtual === pagina
                      ? "bg-green-800 text-white border-1"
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
              className="rounded-lg border px-3 py-2 text-sm transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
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
