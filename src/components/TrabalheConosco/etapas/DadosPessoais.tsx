import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { Controller, useWatch, type Control } from "react-hook-form";
import type { DadosPessoais as DadosPessoaisForm } from "../hooks/useValidacaoEtapas";

const opcoesUF = [
    { label: "Rio de Janeiro", value: "RJ"},
    { label: "São Paulo", value: "SP" },
    { label: "Minas Gerais", value: "MG" },
];

const opcoesMunicipio = [
  { label: "Volta Redonda", value: "volta-redonda" },
  { label: "Rio das Ostras", value: "rio-das-ostras" },
  { label: "Rio de Janeiro", value: "rio-de-janeiro" },
];

function formatarTelefone(valor: string) {
  const numeros = valor.replace(/\D/g, "").slice(0, 11);

  if (numeros.length <= 2) {
    return numeros.length ? `(${numeros}` : "";
  }

  if (numeros.length <= 7) {
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  }

  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

interface DadosPessoaisProps {
  control: Control<DadosPessoaisForm>;
}

export default function DadosPessoais({
  control,
}: DadosPessoaisProps) {

    const pcd = useWatch({
        control,
        name: "pcd",
    });

  return (
    <div className="flex w-full flex-col gap-8">
        <div className="flex flex-wrap gap-6 [&>*]:w-full [&>*]:text-left [&>*]:md:w-[calc(50%-12px)]">
        <Controller
            name="nome"
            control={control}
            rules={{
                required: "Informe seu nome completo.",
                validate: (valor) =>
                valor.trim() !== "" || "Informe seu nome completo.",
            }}
            render={({ field, fieldState }) => (
                <Input
                id="nome"
                label={
                    <>
                    Nome completo
                    {!field.value.trim() && (
                        <span className="text-red-600">*</span>
                    )}
                    </>
                }
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
                />
            )}
        />

        <Controller
            name="telefone"
            control={control}
            rules={{
                required: "Informe seu telefone.",
                minLength: {
                value: 11,
                message: "Informe um telefone com 11 dígitos.",
                },
            }}
            render={({ field, fieldState }) => (
                <Input
                id="telefone"
                label={
                    <>
                    Telefone/WhatsApp
                    {!field.value.trim() && (
                        <span className="text-red-600">*</span>
                    )}
                    </>
                }
                name={field.name}
                type="tel"
                value={formatarTelefone(field.value)}
                onChange={(e) =>
                    field.onChange(
                    e.target.value.replace(/\D/g, "").slice(0, 11)
                    )
                }
                error={fieldState.error?.message}
                />
            )}
        />

        <Controller
            name="nascimento"
            control={control}
            rules={{
                required: "Informe sua data de nascimento.",
                validate: (valor) =>
                valor <= new Date().toLocaleDateString("en-CA") ||
                "A data de nascimento não pode ser futura.",
            }}
            render={({ field, fieldState }) => (
                <Input
                id="nascimento"
                label={
                    <>
                    Data de nascimento
                    {!field.value && (
                        <span className="text-red-600">*</span>
                    )}
                    </>
                }
                name={field.name}
                type="date"
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
                />
            )}
        />

        <Controller
            name="email"
            control={control}
            rules={{
                required: "Informe seu e-mail.",
                pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Informe um e-mail válido.",
                },
            }}
            render={({ field, fieldState }) => (
                <Input
                id="email"
                label={
                    <>
                    E-mail
                    {!field.value.trim() && (
                        <span className="text-red-600">*</span>
                    )}
                    </>
                }
                name={field.name}
                type="email"
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
                />
            )}
        />

        <Controller
            name="uf"
            control={control}
            rules={{
                required: "Selecione seu estado.",
            }}
            render={({ field, fieldState }) => (
                <Select
                id="uf"
                label={
                    <>
                    UF
                    {!field.value && (
                        <span className="text-red-600">*</span>
                    )}
                    </>
                }
                value={field.value}
                onChange={field.onChange}
                options={opcoesUF}
                error={fieldState.error?.message}
                />
            )}
        />

        <Controller
            name="municipio"
            control={control}
            rules={{
                required: "Selecione seu município.",
            }}
            render={({ field, fieldState }) => (
                <Select
                id="municipio"
                label={
                    <>
                    Município
                    {!field.value && (
                        <span className="text-red-600">*</span>
                    )}
                    </>
                }
                value={field.value}
                onChange={field.onChange}
                options={opcoesMunicipio}
                error={fieldState.error?.message}
                />
            )}
        />
        </div>

        <fieldset className="flex w-full flex-col items-start gap-3">
        <legend className="text-sm font-medium text-gray-700">
            Você é uma pessoa com deficiência (PcD)?
            {!pcd && <span className="text-red-600">*</span>}
        </legend>

        <Controller
            name="pcd"
            control={control}
            rules={{
            required: "Selecione uma opção.",
            }}
            render={({ field, fieldState }) => (
            <div className="flex w-full flex-col gap-2">
                <div className="flex gap-6">
                <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                    type="radio"
                    name={field.name}
                    value="sim"
                    checked={field.value === "sim"}
                    onChange={field.onChange}
                    className="h-4 w-4 accent-green-700"
                    />
                    Sim
                </label>

                <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                    type="radio"
                    name={field.name}
                    value="nao"
                    checked={field.value === "nao"}
                    onChange={field.onChange}
                    className="h-4 w-4 accent-green-700"
                    />
                    Não
                </label>
                </div>

                {fieldState.error && (
                <p className="text-left text-xs text-red-500">
                    {fieldState.error.message}
                </p>
                )}
            </div>
            )}
        />

            {pcd === "sim" && (
                <Controller
                name="descricaoPcd"
                control={control}
                rules={{
                    validate: (valor) =>
                    !!valor.trim() || "Descreva sua deficiência.",
                }}
                render={({ field, fieldState }) => (
                    <div className="flex w-full flex-col gap-2">
                    <label
                        htmlFor="descricao-pcd"
                        className={`self-start text-left text-sm font-medium ${
                        fieldState.error
                            ? "text-red-500"
                            : "text-gray-700"
                        }`}
                    >
                        Descreva sua deficiência
                    </label>

                    <textarea
                        id="descricao-pcd"
                        name={field.name}
                        rows={3}
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Digite aqui..."
                        className={`w-full rounded-lg border bg-white p-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:ring-2 ${
                        fieldState.error
                            ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                            : "border-gray-300 focus:border-green-700 focus:ring-green-700/20"
                        }`}
                    />

                    {fieldState.error && (
                        <p className="text-left text-xs text-red-500">
                        {fieldState.error.message}
                        </p>
                    )}
                    </div>
                )}
                />
            )}
        </fieldset>
    </div>
);
}