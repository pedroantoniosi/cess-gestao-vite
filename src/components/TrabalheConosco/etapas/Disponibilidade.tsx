import { Controller, type Control } from "react-hook-form";
import type { Disponibilidade as DisponibilidadeForm } from "../hooks/useValidacaoEtapas";

interface DisponibilidadeProps {
  control: Control<DisponibilidadeForm>;
}

const opcoesModalidade = [
  { label: "100% presencial", value: "presencial" },
  { label: "Remoto", value: "remoto" },
  { label: "Híbrido", value: "hibrido" },
];

const opcoesVinculo = [
  { label: "CLT", value: "clt" },
  { label: "Bolsa", value: "bolsa" },
  { label: "Estágio", value: "estagio" },
];

export default function Disponibilidade({
  control,
}: DisponibilidadeProps) {
  return (
    <>
      <Controller
        name="modalidade"
        control={control}
        rules={{
          validate: (valor) =>
            valor.length > 0 ||
            "Selecione pelo menos uma modalidade de trabalho.",
        }}
        render={({ field, fieldState }) => (
          <fieldset className="flex w-full flex-col gap-3">
            <legend
              className={`text-left text-base font-semibold ${
                fieldState.error ? "text-red-500" : "text-gray-800"
              }`}
            >
              Modalidade de trabalho

              {field.value.length === 0 && (
                <span className="text-red-600">*</span>
              )}
            </legend>

            <div className="flex flex-col gap-3 md:flex-row">
              {opcoesModalidade.map((opcao) => (
                <label
                  key={opcao.value}
                  htmlFor={`modalidade-${opcao.value}`}
                  className={`flex flex-1 cursor-pointer items-center gap-3 rounded-lg border bg-white p-3 text-sm text-gray-700 transition hover:border-green-600 hover:bg-green-50 ${
                    fieldState.error
                      ? "border-red-500"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    id={`modalidade-${opcao.value}`}
                    type="checkbox"
                    name={field.name}
                    value={opcao.value}
                    checked={field.value.includes(opcao.value)}
                    onChange={() =>
                      field.onChange(
                        field.value.includes(opcao.value)
                          ? field.value.filter(
                              (item) => item !== opcao.value
                            )
                          : [...field.value, opcao.value]
                      )
                    }
                    className="h-4 w-4 accent-green-700"
                  />

                  <span>{opcao.label}</span>
                </label>
              ))}
            </div>

            {fieldState.error && (
              <p className="text-left text-xs text-red-500">
                {fieldState.error.message}
              </p>
            )}
          </fieldset>
        )}
      />
      <Controller
        name="vinculo"
        control={control}
        rules={{
          validate: (valor) =>
            valor.length > 0 ||
            "Selecione pelo menos uma opção de vínculo.",
        }}
        render={({ field, fieldState }) => (
          <fieldset className="flex w-full flex-col gap-3">
            <legend
              className={`text-left text-base font-semibold ${
                fieldState.error ? "text-red-500" : "text-gray-800"
              }`}
            >
              Tipo de vínculo

              {field.value.length === 0 && (
                <span className="text-red-600">*</span>
              )}
            </legend>

            <div className="flex flex-col gap-3 md:flex-row">
              {opcoesVinculo.map((opcao) => (
                <label
                  key={opcao.value}
                  htmlFor={`vinculo-${opcao.value}`}
                  className={`flex flex-1 cursor-pointer items-center gap-3 rounded-lg border bg-white p-3 text-sm text-gray-700 transition hover:border-green-600 hover:bg-green-50 ${
                    fieldState.error
                      ? "border-red-500"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    id={`vinculo-${opcao.value}`}
                    type="checkbox"
                    name={field.name}
                    value={opcao.value}
                    checked={field.value.includes(opcao.value)}
                    onChange={() =>
                      field.onChange(
                        field.value.includes(opcao.value)
                          ? field.value.filter(
                              (item) => item !== opcao.value
                            )
                          : [...field.value, opcao.value]
                      )
                    }
                    className="h-4 w-4 accent-green-700"
                  />

                  <span>{opcao.label}</span>
                </label>
              ))}
            </div>

            {fieldState.error && (
              <p className="text-left text-xs text-red-500">
                {fieldState.error.message}
              </p>
            )}
          </fieldset>
        )}
      />
    </>
  );
}