"use client";

import { RiCloseLine, RiSearchLine, RiSparkling2Fill } from "react-icons/ri";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  isSearching?: boolean;
  aiActive?: boolean;
  className?: string;
};

const SearchInput = ({
  value,
  onChange,
  placeholder = "Search…",
  isSearching = false,
  aiActive = false,
  className,
}: Props) => {
  return (
    <div
      className={cn(
        "group relative flex w-full items-center rounded-xl border border-border bg-card shadow-sm transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30",
        className,
      )}
    >
      <span className="pointer-events-none absolute left-3 text-foreground-300 transition-colors group-focus-within:text-primary">
        <RiSearchLine className="size-4" aria-hidden />
      </span>

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search"
        className="w-full rounded-xl bg-transparent py-2.5 pl-9 pr-20 text-sm text-foreground placeholder:text-foreground-300 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
      />

      <div className="absolute right-2 flex items-center gap-1">
        {aiActive && (
          <span
            className="flex animate-pulse items-center text-primary"
            aria-label="AI is interpreting your search"
            title="AI is interpreting your search"
          >
            <RiSparkling2Fill className="size-4" aria-hidden />
          </span>
        )}

        {!aiActive && isSearching && (
          <span
            className="flex size-2 animate-pulse rounded-full bg-foreground-300"
            aria-label="Searching"
          />
        )}

        {value.length > 0 && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="flex size-6 items-center justify-center rounded-full text-foreground-300 hover:bg-muted hover:text-foreground"
          >
            <RiCloseLine className="size-4" aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchInput;
