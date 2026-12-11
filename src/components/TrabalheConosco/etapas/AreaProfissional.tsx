import { Controller, type Control } from "react-hook-form";

import type {
  AreaProfissional as AreaProfissionalForm,
} from "../hooks/useValidacaoEtapas";

interface AreaProfissionalProps {
  control: Control<AreaProfissionalForm>;
}

const funcoesDisponiveis = [
  "Pesquisador(a)",
  "Estudante bolsista",
  "Professor(a) pesquisador(a)",
  "Funções administrativas",
  "Tecnologia",
  "Outros",
];

export default function AreaProfissional({
  control,
}: AreaProfissionalProps) {
  return (
    <div className="flex w-full flex-col gap-6">

      <Controller
        name="funcoes"
        control={control}
        rules={{
          validate: (valor) =>
            valor.length > 0 ||
            "Selecione pelo menos uma função de interesse.",
        }}
        render={({ field, fieldState }) => (
          <fieldset className="flex w-full flex-col gap-4">
            <legend
              className={`text-left text-sm font-medium ${
                fieldState.error
                  ? "text-red-500"
                  : "text-gray-700"
              }`}
            >
              Funções de interesse

              {field.value.length === 0 && (
                <span className="text-red-600">*</span>
              )}
            </legend>

            <div className="flex flex-wrap gap-4 [&>*]:w-full [&>*]:md:w-[calc(50%-8px)]">
              {funcoesDisponiveis.map((funcao) => (
                <label
                  key={funcao}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border bg-white p-3 text-sm text-gray-700 transition hover:border-green-600 hover:bg-green-50 ${
                    fieldState.error
                      ? "border-red-500"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    type="checkbox"
                    name={field.name}
                    value={funcao}
                    checked={field.value.includes(funcao)}
                    onChange={() =>
                      field.onChange(
                        field.value.includes(funcao)
                          ? field.value.filter(
                              (item) => item !== funcao
                            )
                          : [...field.value, funcao]
                      )
                    }
                    className="h-4 w-4 accent-green-700"
                  />

                  {funcao}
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
        name="especialidade"
        control={control}
        render={({ field }) => (
          <div className="flex flex-col gap-2">
            <label
              htmlFor="especialidade"
              className="text-left text-sm font-medium text-gray-700"
            >
              Especialidade, área de estudo ou atuação
            </label>

            <textarea
              id="especialidade"
              name={field.name}
              rows={4}
              value={field.value}
              onChange={field.onChange}
              placeholder="Descreva sua área de interesse..."
              className="w-full rounded-lg border border-gray-300 bg-white p-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-700/20"
            />
          </div>
        )}
      />

    </div>
  );
}