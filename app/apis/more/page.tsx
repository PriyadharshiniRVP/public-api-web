import { getMoreApis } from "../../lib/moreApis";

export const metadata = {
  title: "Explore More APIs | Public API Hub",
  description: "Browse additional public APIs across multiple categories.",
};

export default function MoreApisPage() {
  const apis = getMoreApis();

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Explore More APIs</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          A growing collection of APIs that will be fully curated soon.
        </p>
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {apis.map(api => (
          <li
            key={api.api_name}
            className="rounded-xl border p-5 hover:shadow-md transition"
          >
            <h3 className="font-semibold">{api.api_name}</h3>
            <p className="mt-1 text-sm opacity-80">
              {api.description}
            </p>

            <div className="mt-3 text-xs opacity-70 space-y-1">
              <p><strong>Category:</strong> {api.category}</p>
              <p><strong>Auth:</strong> {api.authentication_type}</p>
            </div>

            <a
              href={api.base_url}
              target="_blank"
              className="mt-3 inline-block text-sm underline"
            >
              Visit API →
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
