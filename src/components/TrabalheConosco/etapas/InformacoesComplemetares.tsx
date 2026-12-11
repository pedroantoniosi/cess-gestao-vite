import Input from "@/components/ui/Input";
import { Controller, type Control } from "react-hook-form";
import type { InformacoesComplementares as InformacoesForm } from "../hooks/useValidacaoEtapas";
import { useRef } from "react";

interface InformacoesComplementaresProps {
  control: Control<InformacoesForm>;
}

export default function InformacoesComplementares({
  control,
}: InformacoesComplementaresProps) {

  const arquivoRef = useRef<HTMLInputElement>(null);

  return (
    <section className="flex w-full flex-col gap-6">
      <div className="flex w-full flex-col gap-5">
        <Controller
          name="linkedin"
          control={control}
          render={({ field }) => (
            <Input
              id="linkedin"
              type="url"
              label="LinkedIn"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />

        <Controller
          name="lattes"
          control={control}
          render={({ field }) => (
            <Input
              id="lattes"
              type="url"
              label="Lattes"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />

        <Controller
          name="github"
          control={control}
          render={({ field }) => (
            <Input
              id="github"
              type="url"
              label="GitHub"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <Controller
        name="curriculo"
        control={control}
        rules={{
          validate: (arquivo) => {
            if (!arquivo) {
              return "Envie seu currículo.";
            }

            if (
              arquivo.type !== "application/pdf" &&
              !arquivo.name.toLowerCase().endsWith(".pdf")
            ) {
              return "O currículo deve estar em formato PDF.";
            }

            return true;
          },
        }}
        render={({ field, fieldState }) => (
          <div className="flex flex-col gap-2 text-left">
            <label
              htmlFor="curriculo"
              className={`text-sm font-medium ${
                fieldState.error ? "text-red-500" : "text-gray-700"
              }`}
            >
              Currículo <span className="text-red-600">*</span>
            </label>

            <input
              id="curriculo"
              name={field.name}
              type="file"
              accept=".pdf,application/pdf"
              ref={(element) => {
                field.ref(element);
                arquivoRef.current = element;
              }}
              onBlur={field.onBlur}
              onChange={(e) =>
                field.onChange(e.target.files?.[0] ?? null)
              }
              className={`block w-full cursor-pointer rounded-lg border bg-white text-gray-700 file:cursor-pointer file:rounded-md file:border-0 file:bg-green-50 file:px-4 file:py-3 file:font-medium file:text-green-800 hover:file:bg-green-100 ${
                fieldState.error ? "border-red-500" : "border-gray-300"
              }`}
            />

            <p className="text-sm text-gray-500">
              Envie seu currículo em formato PDF.
            </p>

            {fieldState.error && (
              <p className="text-left text-xs text-red-500">
                {fieldState.error.message}
              </p>
            )}

            {field.value && (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-3">
                <span className="break-all text-sm text-green-800">
                  {field.value.name}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    field.onChange(null);

                    if (arquivoRef.current) {
                      arquivoRef.current.value = "";
                    }
                  }}
                  className="text-sm font-medium text-red-600"
                >
                  Remover
                </button>
              </div>
            )}
          </div>
        )}
      />

      <Controller
        name="outrasInformacoes"
        control={control}
        render={({ field }) => (
          <div className="flex flex-col gap-2 text-left">
            <label
              htmlFor="outrasInformacoes"
              className="text-sm font-medium text-gray-700"
            >
              Outras informações
            </label>

            <textarea
              id="outrasInformacoes"
              name={field.name}
              rows={5}
              value={field.value}
              onChange={field.onChange}
              placeholder="Compartilhe outras informações relevantes sobre seu perfil..."
              className="w-full rounded-lg border border-gray-300 bg-white p-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-700/20"
            />
          </div>
        )}
      />

      <section className="flex flex-col gap-3 border-t border-gray-100 pt-5 text-left">
        <h3 className="text-lg font-semibold text-gray-900">
          Termos e condições (LGPD)
        </h3>

        <p className="text-sm leading-relaxed text-gray-600">
          Declaro estar ciente e autorizo o tratamento dos meus
          dados pessoais para participação em processos seletivos,
          composição e gerenciamento do banco de talentos e
          contato para oportunidades compatíveis, conforme a Lei
          Geral de Proteção de Dados (Lei nº 13.709/2018).
        </p>

        <Controller
          name="aceitouLGPD"
          control={control}
          rules={{
            validate: (valor) =>
              valor || "É necessário aceitar os termos da LGPD.",
          }}
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-2">
              <label
                htmlFor="aceitouLGPD"
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
                  field.value
                    ? "border-green-600 bg-green-50"
                    : fieldState.error
                      ? "border-red-500 bg-white"
                      : "border-gray-200 bg-white hover:border-green-400"
                }`}
              >
                <input
                  id="aceitouLGPD"
                  name={field.name}
                  type="checkbox"
                  checked={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  className="h-4 w-4 shrink-0 accent-green-700"
                />

                <span className="text-sm text-gray-700">
                  Li e concordo com o tratamento dos meus dados
                  para as finalidades informadas.

                  {!field.value && (
                    <span className="text-red-600">*</span>
                  )}
                </span>
              </label>

              {fieldState.error && (
                <p className="text-left text-xs text-red-500">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      </section>
    </section>
  );
}
