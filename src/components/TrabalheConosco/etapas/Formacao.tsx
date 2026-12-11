import { 
  Trash2,
  ChevronDown,
  GraduationCap,
  } from "lucide-react";
import { Controller, type Control } from "react-hook-form";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

import type { Formacao } from "../hooks/useValidacaoEtapas";

interface FormacaoProps {
  formacoes: Formacao[];
  control: Control<Formacao>;
  adicionarFormacao: () => Promise<boolean>;
  removerFormacao: (index: number) => void;
}

const opcoesFormacao = [
  { label: "Ensino médio", value: "ensino-medio" },
  { label: "Curso Técnico", value: "tecnico" },
  { label: "Graduação", value: "graduacao" },
  { label: "Curso/Extensão", value: "extensao" },
  { label: "Pós-Graduação", value: "pos-graduacao" },
  { label: "MBA", value: "mba" },
  { label: "Mestrado", value: "mestrado" },
  { label: "Doutorado", value: "doutorado" },
  { label: "Pós-Doutorado", value: "pos-doutorado" },
  { label: "Outro", value: "outro" },
];

const opcoesSituacao = [
  { label: "Cursando", value: "cursando" },
  { label: "Concluído", value: "concluido" },
  { label: "Pausado", value: "pausado" },
];

export default function Formacao({
  formacoes,
  control,
  adicionarFormacao,
  removerFormacao,
}: FormacaoProps) {
  return (
    <section className="flex w-full flex-col gap-6">

      {/* Formações adicionadas */}

      {formacoes.map((formacao, index) => (
        <article
          key={`${formacao.curso}-${index}`}
          className="relative flex flex-col rounded-lg border border-gray-200 bg-gray-50"
        >
          <details className="group w-full">
            <summary className="flex cursor-pointer list-none items-center gap-4 p-4 pr-16 [&::-webkit-details-marker]:hidden">

              <GraduationCap
                size={24}
                className="shrink-0 text-green-700"
              />

              <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
                <h3 className="break-words text-left font-semibold text-gray-900">
                  {formacao.curso}
                </h3>

                <p className="text-left text-sm text-gray-500">
                  {opcoesFormacao.find(
                    (opcao) => opcao.value === formacao.tipo
                  )?.label || formacao.tipo}

                  {" • "}

                  {opcoesSituacao.find(
                    (opcao) => opcao.value === formacao.situacao
                  )?.label || formacao.situacao}
                </p>
              </div>

              <ChevronDown
                size={20}
                className="shrink-0 text-gray-500 transition-transform group-open:rotate-180"
              />

            </summary>

            <div className="flex flex-wrap gap-4 border-t border-gray-200 p-4 [&>*]:w-full [&>*]:md:w-[calc(50%-8px)]">

              <div className="flex flex-col items-start gap-1">
                <span className="text-sm font-medium text-gray-700">
                  Tipo de formação
                </span>

                <p className="text-gray-900">
                  {opcoesFormacao.find(
                    (opcao) => opcao.value === formacao.tipo
                  )?.label || formacao.tipo}
                </p>
              </div>

              <div className="flex flex-col items-start gap-1">
                <span className="text-sm font-medium text-gray-700">
                  Situação
                </span>

                <p className="text-gray-900">
                  {opcoesSituacao.find(
                    (opcao) => opcao.value === formacao.situacao
                  )?.label || formacao.situacao}
                </p>
              </div>

              <div className="flex flex-col items-start gap-1">
                <span className="text-sm font-medium text-gray-700">
                  Curso
                </span>

                <p className="text-gray-900">
                  {formacao.curso}
                </p>
              </div>

              <div className="flex flex-col items-start gap-1">
                <span className="text-sm font-medium text-gray-700">
                  Instituição
                </span>

                <p className="text-gray-900">
                  {formacao.instituicao}
                </p>
              </div>

              <div className="flex flex-col items-start gap-1">
                <span className="text-sm font-medium text-gray-700">
                  Ano de início
                </span>

                <p className="text-gray-900">
                  {formacao.anoInicio}
                </p>
              </div>

              <div className="flex flex-col items-start gap-1">
                <span className="text-sm font-medium text-gray-700">
                  Ano de conclusão
                </span>

                <p className="text-gray-900">
                  {formacao.anoConclusao}
                </p>
              </div>

            </div>
          </details>

          <button
            type="button"
            aria-label="Remover formação"
            title="Remover formação"
            onClick={() => removerFormacao(index)}
            className="absolute right-4 top-4 rounded-lg p-2 text-red-600 transition-colors hover:bg-red-100"
          >
            <Trash2 size={20} />
          </button>

        </article>
      ))}

      {/* Adicionar formação */}

      <section className="flex flex-col gap-5">

        <h3 className="text-left text-lg font-semibold text-gray-900">
          {formacoes.length === 0
            ? "Adicionar formação"
            : "Adicionar outra formação"}
        </h3>

        <div className="flex flex-wrap gap-6 [&>*]:w-full [&>*]:text-left [&>*]:md:w-[calc(50%-12px)]">

          <Controller
            name="tipo"
            control={control}
            rules={{
              required: "Selecione o tipo de formação.",
            }}
            render={({ field, fieldState }) => (
              <Select
                id="tipoFormacao"
                label="Tipo de formação"
                options={opcoesFormacao}
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="situacao"
            control={control}
            rules={{
              required: "Selecione a situação da formação.",
            }}
            render={({ field, fieldState }) => (
              <Select
                id="situacaoFormacao"
                label="Situação"
                options={opcoesSituacao}
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="curso"
            control={control}
            rules={{
              required: "Informe o curso.",
              validate: (valor) =>
                !!valor.trim() || "Informe o curso.",
            }}
            render={({ field, fieldState }) => (
              <Input
                id="curso"
                name={field.name}
                type="text"
                label="Curso"
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="instituicao"
            control={control}
            rules={{
              required: "Informe a instituição.",
              validate: (valor) =>
                !!valor.trim() || "Informe a instituição.",
            }}
            render={({ field, fieldState }) => (
              <Input
                id="instituicao"
                name={field.name}
                type="text"
                label="Instituição"
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="anoInicio"
            control={control}
            rules={{
              required: "Informe o ano de início.",
              min: {
                value: 1950,
                message: "Informe um ano a partir de 1950.",
              },
              max: {
                value: 2100,
                message: "Informe um ano até 2100.",
              },
              validate: (valor) =>
                /^\d{4}$/.test(valor) || "Informe um ano válido.",
            }}
            render={({ field, fieldState }) => (
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="anoInicio"
                  className={`text-sm font-medium ${
                    fieldState.error
                      ? "text-red-500"
                      : "text-gray-700"
                  }`}
                >
                  Ano de início
                  {!field.value && (
                    <span className="text-red-600">*</span>
                  )}
                </label>

                <input
                  id="anoInicio"
                  name={field.name}
                  type="number"
                  min={1950}
                  max={2100}
                  placeholder="Ex.: 2024"
                  value={field.value}
                  onChange={field.onChange}
                  className={`w-full rounded-lg border bg-white p-3 text-gray-900 outline-none ${
                    fieldState.error
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-green-700"
                  }`}
                />

                {fieldState.error && (
                  <p className="text-xs text-red-500">
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            )}
          />

          <Controller
            name="anoConclusao"
            control={control}
            rules={{
              required: "Informe o ano de conclusão.",
              min: {
                value: 1950,
                message: "Informe um ano a partir de 1950.",
              },
              max: {
                value: 2100,
                message: "Informe um ano até 2100.",
              },
              validate: {
                formato: (valor) =>
                  /^\d{4}$/.test(valor) || "Informe um ano válido.",

                periodo: (valor, valores) =>
                  !valores.anoInicio ||
                  Number(valor) >= Number(valores.anoInicio) ||
                  "A conclusão não pode ser anterior ao início.",
              },
            }}
            render={({ field, fieldState }) => (
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="anoConclusao"
                  className={`text-sm font-medium ${
                    fieldState.error
                      ? "text-red-500"
                      : "text-gray-700"
                  }`}
                >
                  Ano de conclusão
                  {!field.value && (
                    <span className="text-red-600">*</span>
                  )}
                </label>

                <input
                  id="anoConclusao"
                  name={field.name}
                  type="number"
                  min={1950}
                  max={2100}
                  placeholder="Ex.: 2028"
                  value={field.value}
                  onChange={field.onChange}
                  className={`w-full rounded-lg border bg-white p-3 text-gray-900 outline-none ${
                    fieldState.error
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-green-700"
                  }`}
                />

                {fieldState.error && (
                  <p className="text-xs text-red-500">
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            )}
          />

        </div>

        <div className="flex justify-start">
          <Button
            type="button"
            variant="primary"
            onClick={adicionarFormacao}
          >
            + Adicionar formação
          </Button>
        </div>

      </section>
    </section>
  );
}