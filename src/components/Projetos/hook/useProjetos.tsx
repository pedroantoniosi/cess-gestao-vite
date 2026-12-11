import { useMemo, useState } from "react";

import projetosData from "../projetosData";

export default function useProjetos() {
  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [paginaAtual, setPaginaAtual] = useState(1);

  const itensPorPagina = 8;

  // Categorias disponíveis
  const categorias = useMemo(
    () => [
      { value: "Todas", label: "Todas as categorias" },
      ...Array.from(new Set(projetosData.map((item) => item.categoria))).map(
        (categoria) => ({
          value: categoria,
          label: categoria,
        }),
      ),
    ],
    [],
  );

  // Filtragem dos projetos
  const projetosFiltrados = useMemo(() => {
    const termo = search.toLowerCase().trim();

    return projetosData.filter((item) => {
      const correspondeBusca =
        item.title.toLowerCase().includes(termo) ||
        item.description.toLowerCase().includes(termo);

      const correspondeCategoria =
        categoria === "Todas" || item.categoria === categoria;

      return correspondeBusca && correspondeCategoria;
    });
  }, [search, categoria]);

  // Total de páginas
  const totalPaginas = Math.ceil(projetosFiltrados.length / itensPorPagina);

  // Projetos da página atual
  const projetosPaginados = useMemo(() => {
    const inicio = (paginaAtual - 1) * itensPorPagina;

    return projetosFiltrados.slice(inicio, inicio + itensPorPagina);
  }, [projetosFiltrados, paginaAtual]);

  // Navegação entre páginas
  const mudarPagina = (pagina: number) => {
    setPaginaAtual(Math.min(Math.max(1, pagina), totalPaginas));
  };

  // Atualização da busca
  const atualizarBusca = (valor: string) => {
    setSearch(valor);
    setPaginaAtual(1);
  };

  // Atualização da categoria
  const atualizarCategoria = (valor: string) => {
    setCategoria(valor);
    setPaginaAtual(1);
  };

  return {
    search,
    setSearch: atualizarBusca,
    categoria,
    setCategoria: atualizarCategoria,
    categorias,
    projetosFiltrados,
    projetosPaginados,
    paginaAtual,
    totalPaginas,
    mudarPagina,
    itensPorPagina,
  };
}
