import Select from "@/components/ui/Select";

interface ExperienciaProps {
  experienciaProfissional: string;
  setExperienciaProfissional: (valor: string) => void;
  experienciaPesquisa: string;
  setExperienciaPesquisa: (valor: string) => void;
  experienciaDocencia: string;
  setExperienciaDocencia: (valor: string) => void;
}

const opcoesExperiencia = [
  { label: "Não possui", value: "nao-possui" },
  { label: "Menos de 1 ano", value: "menos-1-ano" },
  { label: "De 1 a 3 anos", value: "1-3-anos" },
  { label: "De 3 a 7 anos", value: "3-7-anos" },
  { label: "Mais de 7 anos", value: "mais-7-anos" },
];

export default function Experiencia({
  experienciaProfissional,
  setExperienciaProfissional,
  experienciaPesquisa,
  setExperienciaPesquisa,
  experienciaDocencia,
  setExperienciaDocencia,
}: ExperienciaProps) {
  return (
    <section className="flex w-full flex-col gap-5 text-left">
      <Select
        id="experienciaProfissional"
        label="Experiência profissional na área"
        options={opcoesExperiencia}
        value={experienciaProfissional}
        onChange={(e) =>
          setExperienciaProfissional(e.target.value)
        }
      />

      <Select
        id="experienciaPesquisa"
        label="Experiência em pesquisa científica"
        options={opcoesExperiencia}
        value={experienciaPesquisa}
        onChange={(e) =>
          setExperienciaPesquisa(e.target.value)
        }
      />

      <Select
        id="experienciaDocencia"
        label="Experiência em docência"
        options={opcoesExperiencia}
        value={experienciaDocencia}
        onChange={(e) =>
          setExperienciaDocencia(e.target.value)
        }
      />
    </section>
  );
}