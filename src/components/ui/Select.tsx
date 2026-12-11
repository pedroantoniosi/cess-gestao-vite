interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  id: string;
  label: string | React.ReactNode;
  options: SelectOption[];
  value?: string;
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export default function Select({
  id,
  label,
  options,
  value,
  error,
  onChange,
}: SelectProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={id}
        className={`text-sm font-medium ${error ? "text-red-500" : "text-gray-700"}`}
      >
        {label}
      </label>

      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-lg border bg-white p-2 text-sm text-gray-900 outline-none transition-colors focus:ring-2 ${
          error
            ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
            : "border-gray-300 focus:border-green-700 focus:ring-green-700/20"
        }`}
      >
        <option value="" disabled>
          Selecione uma opção
        </option>

        {options.map(({ label, value }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      {error && (
        <p id={`${id}-error`} className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
