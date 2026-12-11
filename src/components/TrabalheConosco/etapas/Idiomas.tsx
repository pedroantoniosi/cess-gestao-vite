import SearchSelect from "@/components/ui/SearchSelect";
import Select from "@/components/ui/Select";
import type { idiomasProps } from "@/types/idiomas";
import { useEffect, useState } from "react";
import { Controller, type Control } from "react-hook-form";
import type { Idioma } from "../hooks/useValidacaoEtapas";

const levels = [
  { label: "Básico", value: "basico" },
  { label: "Intermediário", value: "intermediario" },
  { label: "Avançado", value: "avancado" },
  { label: "Fluente", value: "fluente" },
];

interface IdiomasProps {
  control: Control<Idioma>;
}

export default function Idiomas({ control }: IdiomasProps) {
  const [languages, setLanguages] = useState<idiomasProps[]>([]);

  useEffect(() => {
    async function fetchIdiomas() {
      try {
        const response = await fetch("/api/idiomas");

        if (!response.ok) {
          throw new Error("Erro ao carregar idiomas");
        }

        const data: idiomasProps[] = await response.json();

        setLanguages(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchIdiomas();
  }, []);

  return (
    <div className="flex flex-wrap gap-4 *:w-full *:md:w-[calc(50%-8px)]">
      <Controller
        name="idioma"
        control={control}
        rules={{
          required: "Selecione o idioma.",
        }}
        render={({ field, fieldState }) => (
          <SearchSelect
            id="idioma"
            label="Idioma"
            options={languages}
            placeholder="Nenhum idioma selecionado"
            searchPlaceholder="Pesquisar idioma..."
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="leitura"
        control={control}
        rules={{
          required: "Selecione o nível de leitura.",
        }}
        render={({ field, fieldState }) => (
          <Select
            id="leitura"
            label="Leitura"
            options={levels}
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="escuta"
        control={control}
        rules={{
          required: "Selecione o nível de escuta.",
        }}
        render={({ field, fieldState }) => (
          <Select
            id="escuta"
            label="Escuta"
            options={levels}
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="conversacao"
        control={control}
        rules={{
          required: "Selecione o nível de conversação.",
        }}
        render={({ field, fieldState }) => (
          <Select
            id="conversacao"
            label="Conversação"
            options={levels}
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
    </div>
  );
}
