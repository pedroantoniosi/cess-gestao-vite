import { useState } from "react";

import TimeData from "@/components/Time/TimeData";
import Card from "@/components/Time/ui/Card";
import SearchField from "../ui/SearchField";

const categorias = [
  {
    nome: "Coordenação",
    titulo: "Coordenação",
    descricao: "Conheça os profissionais responsáveis pela coordenação.",
  },
  {
    nome: "Professores",
    titulo: "Professores",
    descricao: "Conheça os professores que integram nossa equipe.",
  },
  {
    nome: "Pesquisadores",
    titulo: "Pesquisadores",
    descricao: "Profissionais dedicados à pesquisa e ao desenvolvimento.",
  },
  {
    nome: "Apoio Especializado",
    titulo: "Apoio Especializado",
    descricao: "Profissionais que oferecem suporte técnico e especializado.",
  },
  {
    nome: "Bolsistas",
    titulo: "Bolsistas",
    descricao: "Estudantes e profissionais em formação.",
  },
];

export default function Time() {
  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState("Todas");

  // Filtragem dos integrantes
  const filteredData = TimeData.filter((item) => {
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      item.nome.toLowerCase().includes(searchTerm) ||
      item.ocupacao.toLowerCase().includes(searchTerm);

    const matchesCategoria =
      categoria === "Todas" || item.categoria === categoria;

    return matchesSearch && matchesCategoria;
  });

  return (
    <div>
      <SearchField
        badge="Nossa equipe"
        search={search}
        onSearchChange={setSearch}
        placeholder="Buscar integrantes..."
        ariaLabel="Buscar integrantes"
        filters={[
          {
            id: "categoria",
            label: "Categoria",
            value: categoria,
            onChange: setCategoria,
            options: [
              { value: "Todas", label: "Todas as categorias" },
              { value: "Coordenação", label: "Coordenação" },
              { value: "Professores", label: "Professores" },
              { value: "Pesquisadores", label: "Pesquisadores" },
              { value: "Bolsistas", label: "Bolsistas" },
              {
                value: "Apoio Especializado",
                label: "Apoio Especializado",
              },
            ],
          },
        ]}
      >
        <div className="flex flex-col gap-12">
          {categorias.map((grupo) => {
            const integrantes = filteredData.filter(
              (item) => item.categoria === grupo.nome,
            );

            if (integrantes.length === 0) return null;

            return (
              <section key={grupo.nome} className="flex flex-col gap-6">
                {/* Cabeçalho da categoria */}
                <div className="flex flex-col gap-2">
                  <h2 className="text-4xl font-black text-green-800">
                    {grupo.titulo}
                  </h2>

                  <p className="text-sm text-zinc-500">{grupo.descricao}</p>
                </div>

                {/* Cards dos integrantes */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {integrantes.map((item) => (
                    <Card
                      key={item.id}
                      id={item.id}
                      nome={item.nome}
                      ocupacao={item.ocupacao}
                      categoria={item.categoria}
                      lattes={item.lattes}
                      image={item.image}
                    />
                  ))}
                </div>
              </section>
            );
          })}

          {/* Nenhum resultado */}
          {filteredData.length === 0 && (
            <p className="py-8 text-center text-zinc-500">
              Nenhum integrante encontrado.
            </p>
          )}
        </div>
      </SearchField>
    </div>
  );
}
