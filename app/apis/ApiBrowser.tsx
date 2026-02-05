"use client";

import { useMemo, useState, useRef, useEffect } from "react";

type Api = {
  slug: string;
  api_name: string;
  description: string;
  category: string;
  authentication_type: string;
};

/* ---------- Custom Dropdown (theme-safe) ---------- */
function Dropdown({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="
          flex min-w-50 items-center justify-between
          rounded-md border px-3 py-2 text-sm
          bg-white text-zinc-900 border-zinc-300
          dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-700
          focus:outline-none
        "
      >
        <span>{value}</span>
        <span className="opacity-60">▾</span>
      </button>

      {open && (
        <div
          className="
            absolute z-50 mt-1 w-full rounded-md border shadow-lg
            bg-white text-zinc-900 border-zinc-200
            dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-700
          "
        >
          {options.map(option => (
            <button
              key={option}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className="
                block w-full px-3 py-2 text-left text-sm
                hover:bg-zinc-100 dark:hover:bg-zinc-800
              "
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Main Component ---------- */
export default function ApiBrowser({ apis }: { apis: Api[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("az");
  const [authFilter, setAuthFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(apis.map(api => api.category))),
    [apis]
  );

  const authTypes = useMemo(
    () => Array.from(new Set(apis.map(api => api.authentication_type))),
    [apis]
  );

  const filteredApis = useMemo(() => {
    let result = [...apis];

    if (query) {
      result = result.filter(api =>
        api.api_name.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter(api => api.category === categoryFilter);
    }

    if (authFilter !== "all") {
      result = result.filter(
        api => api.authentication_type === authFilter
      );
    }

    result.sort((a, b) =>
      sort === "az"
        ? a.api_name.localeCompare(b.api_name)
        : b.api_name.localeCompare(a.api_name)
    );

    return result;
  }, [apis, query, sort, authFilter, categoryFilter]);

  return (
    <section className="space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="Search APIs..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="
            rounded-md border px-3 py-2 text-sm
            bg-white text-zinc-900 border-zinc-300
            dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-700
            focus:outline-none
          "
        />

        <Dropdown
          value={categoryFilter === "all" ? "All Categories" : categoryFilter}
          options={["All Categories", ...categories]}
          onChange={v =>
            setCategoryFilter(v === "All Categories" ? "all" : v)
          }
        />

        <Dropdown
          value={authFilter === "all" ? "All Auth Types" : authFilter}
          options={["All Auth Types", ...authTypes]}
          onChange={v =>
            setAuthFilter(v === "All Auth Types" ? "all" : v)
          }
        />

        <Dropdown
          value={sort === "az" ? "Sort A–Z" : "Sort Z–A"}
          options={["Sort A–Z", "Sort Z–A"]}
          onChange={v =>
            setSort(v === "Sort A–Z" ? "az" : "za")
          }
        />
      </div>

      {/* Results */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredApis.map(api => (
          <a
            key={api.slug}
            href={`/apis/${api.slug}`}
            className="
              rounded-xl border p-4 transition hover:shadow-md
              bg-white border-zinc-200 text-zinc-900
              dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-100
            "
          >
            <h3 className="font-semibold">{api.api_name}</h3>
            <p className="text-sm opacity-80">{api.description}</p>

            <div className="mt-2 text-xs opacity-60 space-y-1">
              <p>Category: {api.category}</p>
              <p>Auth: {api.authentication_type}</p>
            </div>
          </a>
        ))}
      </div>

      {filteredApis.length === 0 && (
        <p className="text-sm opacity-60">
          No APIs match your criteria.
        </p>
      )}
    </section>
  );
}