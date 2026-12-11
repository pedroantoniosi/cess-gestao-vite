import { Check, ChevronDown, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface SearchSelectOption {
  value: string;
  label: string;
}

interface SearchSelectProps {
  label: string;
  id: string;
  options?: SearchSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  required?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
}

export default function SearchSelect({
  label,
  id,
  options = [],
  placeholder = "Selecione uma opção",
  searchPlaceholder = "Pesquisar veículo...",
  required = false,
  value,
  onChange,
  error,
}: SearchSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [internalValue, setInternalValue] = useState("");

  const selected = options.find(
    (option) => option.value === (value ?? internalValue)
  );

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fecha o dropdown ao clicar fora do componente
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(search.toLowerCase()),
  );

  function handleSelect(option: SearchSelectOption) {
  setInternalValue(option.value);
  onChange?.(option.value);
  setSearch("");
  setIsOpen(false);
  }

  return (
    <div ref={dropdownRef} className="relative flex flex-col gap-2">
      <label htmlFor={id} className={`text-sm font-medium ${
          error ? "text-red-500" : "text-black"
      }`}>
        {label}
      </label>

      <button
        type="button"
        id={id}
        onClick={() => setIsOpen(!isOpen)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`flex w-full items-center justify-between rounded-lg border bg-white p-2 text-sm text-black ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        >
        <span className={selected ? "text-black" : "text-black"}>
          {selected?.label || placeholder}
        </span>

        <ChevronDown
          size={18}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-lg border border-white/10 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-white/10 px-3">
            <Search size={17} className="text-black" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-full border border-neutral-200 bg-transparent p-2 text-sm text-black outline-none placeholder:text-white/40 focus-within:border-green-700"
            />
          </div>

          <ul className="max-h-67 overflow-y-auto py-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    onClick={() => handleSelect(option)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-black transition-colors hover:bg-neutral-100"
                  >
                    {option.label}

                    {selected?.value === option.value && (
                      <Check size={16} className="text-black" />
                    )}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-4 py-3 text-sm text-neutral-400">
                Nenhum veículo encontrado.
              </li>
            )}
          </ul>
        </div>
      )}

      <input
        type="hidden"
        name={id}
        value={selected?.value || ""}
        required={required}
      />
      {error && (
      <p id={`${id}-error`} className="text-left text-xs text-red-500">
        {error}
      </p>
      )}
    </div>
  );
}
