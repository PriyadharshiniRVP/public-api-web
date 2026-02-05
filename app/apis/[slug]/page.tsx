import { getAllApis, getApiBySlug } from "../../lib/apis";
import { notFound } from "next/navigation";

/* ---------- Static generation ---------- */
export async function generateStaticParams() {
  return getAllApis().map(api => ({
    slug: api.slug,
  }));
}

/* ---------- Detail page ---------- */
export default async function ApiDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const api = getApiBySlug(slug);

  if (!api) {
    notFound();
  }

  return (
    <article className="space-y-8">
      {/* Header */}
      <header>
        <h1 className="text-3xl font-bold">
          {api.api_name}
        </h1>
        <p className="mt-2 text-lg opacity-80">
          {api.description}
        </p>
      </header>

      {/* Overview */}
      <section className="rounded-xl border p-6 space-y-2">
        <h2 className="font-semibold text-lg">
          Overview
        </h2>
        <p className="text-sm leading-relaxed opacity-80">
          {api.api_name} is a public API categorized under{" "}
          <strong>{api.category}</strong>. Developers can use this API
          to integrate external functionality into applications
          without building everything from scratch.
        </p>
      </section>

      {/* Details + Use cases */}
      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border p-6 space-y-2 text-sm">
          <h3 className="font-semibold">
            Technical Details
          </h3>
          <p><strong>Category:</strong> {api.category}</p>
          <p><strong>Authentication:</strong> {api.authentication_type}</p>
          <p>
            <strong>Base URL:</strong>{" "}
            <a
              href={api.base_url}
              target="_blank"
              className="underline"
            >
              {api.base_url}
            </a>
          </p>
        </div>

        <div className="rounded-xl border p-6 space-y-2 text-sm">
          <h3 className="font-semibold">
            Common Use Cases
          </h3>
          <ul className="list-disc pl-4 opacity-80">
            <li>Learning API integration</li>
            <li>Building side projects</li>
            <li>Rapid prototyping</li>
            <li>Testing frontend or backend apps</li>
          </ul>
        </div>
      </section>
    </article>
  );
}
