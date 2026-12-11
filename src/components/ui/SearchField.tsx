import { useState, type ReactNode } from "react";
import Badge from "./Badge";
import Container from "./Container";
import SearchInput from "./SearchInput";
import Select from "./Select";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SearchFilter {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}

interface SearchFieldProps {
  badge: string;
  children: ReactNode;

  search?: string;
  placeholder?: string;
  ariaLabel?: string;

  filters?: SearchFilter[];

  onSearchChange?: (value: string) => void;

  className?: string;
  contentClassName?: string;
}

export default function SearchField({
  badge,
  children,
  search,
  placeholder = "Buscar...",
  ariaLabel = "Buscar",
  filters = [],
  onSearchChange,
  className = "",
  contentClassName = "",
}: SearchFieldProps) {
  const [internalSearch, setInternalSearch] = useState("");

  const currentSearch = search ?? internalSearch;

  function handleSearchChange(value: string) {
    if (search === undefined) {
      setInternalSearch(value);
    }

    onSearchChange?.(value);
  }

  return (
    <section className={className}>
      <Container>
        <div className="mb-4 flex flex-col gap-2">
          <Badge title={badge} />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <SearchInput
              value={currentSearch}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder={placeholder}
              aria-label={ariaLabel}
            />

            {filters.map((filter) => (
              <Select
                key={filter.id}
                id={filter.id}
                label={filter.label}
                value={filter.value}
                onChange={(event) => filter.onChange(event.target.value)}
                options={filter.options}
              />
            ))}
          </div>
        </div>

        <div className={contentClassName}>{children}</div>
      </Container>
    </section>
  );
}
