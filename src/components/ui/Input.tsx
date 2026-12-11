interface InputProps {
  id: string;
  label: string | React.ReactNode;
  type?: React.HTMLInputTypeAttribute;
  name?: string;
  value?: string;
  checked?: boolean;
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Input({
  id,
  label,
  type = "text",
  name,
  value,
  onChange,
  checked,
  error,
}: InputProps) {
  return (
    <div className="flex w-full flex-col gap-1">
      <div className="relative w-full">
        <input
          id={id}
          name={name ?? id}
          type={type}
          value={value}
          checked={checked}
          onChange={onChange}
          placeholder=" "
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`
            peer w-full rounded-lg border
            bg-white px-3 pb-2 pt-5 text-sm text-black
            outline-none transition-all duration-200
            focus:ring-2
            ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-gray-300 focus:border-green-700 focus:ring-green-700/20"
            }
          `}
        />

        <label
          htmlFor={id}
          className={`
            pointer-events-none absolute left-3 top-1/2
            -translate-y-1/2 origin-left text-sm
            transition-all duration-200 ease-in-out
            peer-focus:top-2
            peer-focus:translate-y-0
            peer-focus:scale-75
            peer-not-placeholder-shown:top-2
            peer-not-placeholder-shown:translate-y-0
            peer-not-placeholder-shown:scale-75
            ${error ? "text-red-500" : "text-gray-500"}
          `}
        >
          {label}
        </label>
      </div>

      {error && (
        <p id={`${id}-error`} className="text-left text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}