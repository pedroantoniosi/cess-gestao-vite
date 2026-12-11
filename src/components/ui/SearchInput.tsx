import type { ChangeEvent } from "react";

interface SearchInputProps {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  "aria-label": string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Pesquisar...",
  "aria-label": ariaLabel,
}: SearchInputProps) {
  return (
    <input
      type="search"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      aria-label={ariaLabel}
      className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm text-gray-900 outline-none transition-colors focus:border-green-700 focus:ring-2 focus:ring-green-700/20"
    />
  );
}
