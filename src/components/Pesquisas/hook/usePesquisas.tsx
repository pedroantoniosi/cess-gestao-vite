import { useMemo, useState } from "react";

import pesquisasData from "../PesquisaData";

export default function usePesquisas() {
  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [paginaAtual, setPaginaAtual] = useState(1);

  const itensPorPagina = 9;

  // Categorias disponíveis
  const categorias = useMemo(
    () => [
      { value: "Todas", label: "Todas as áreas" },
      ...Array.from(new Set(pesquisasData.map((item) => item.categoria))).map(
        (categoria) => ({
          value: categoria,
          label: categoria,
        }),
      ),
    ],
    [],
  );

  // Filtragem das pesquisas
  const pesquisasFiltradas = useMemo(() => {
    const termo = search.toLowerCase().trim();

    return pesquisasData.filter((item) => {
      const correspondeBusca =
        item.titulo.toLowerCase().includes(termo) ||
        item.descricao.toLowerCase().includes(termo);

      const correspondeCategoria =
        categoria === "Todas" || item.categoria === categoria;

      return correspondeBusca && correspondeCategoria;
    });
  }, [search, categoria]);

  // Total de páginas
  const totalPaginas = Math.ceil(pesquisasFiltradas.length / itensPorPagina);

  // Pesquisas da página atual
  const pesquisasPaginadas = useMemo(() => {
    const inicio = (paginaAtual - 1) * itensPorPagina;

    return pesquisasFiltradas.slice(inicio, inicio + itensPorPagina);
  }, [pesquisasFiltradas, paginaAtual]);

  // Navegação entre páginas
  const mudarPagina = (pagina: number) => {
    setPaginaAtual(Math.min(Math.max(1, pagina), totalPaginas));
  };

  // Atualização da busca e categoria
  const atualizarBusca = (valor: string) => {
    setSearch(valor);
    setPaginaAtual(1);
  };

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
    pesquisasFiltradas,
    pesquisasPaginadas,
    paginaAtual,
    totalPaginas,
    mudarPagina,
    itensPorPagina,
  };
}
