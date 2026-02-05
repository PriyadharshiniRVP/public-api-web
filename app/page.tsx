export default function Home() {
  return (
    <section className="space-y-16">
      {/* Hero */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">
          Public API Hub
        </h1>
        <p className="mx-auto max-w-2xl text-lg opacity-80">
          A curated directory of free and public APIs for developers and
          creators. Explore, compare, and integrate APIs across multiple
          domains — all in one place.
        </p>

        <a
          href="/apis"
          className="inline-block rounded-md bg-black px-6 py-3 text-white dark:bg-white dark:text-black"
        >
          Browse APIs
        </a>
      </section>

      {/* Features */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border p-6">
          <h3 className="font-semibold mb-2">
            Discover APIs
          </h3>
          <p className="text-sm opacity-80">
            Browse a growing collection of public APIs with detailed
            descriptions and technical information.
          </p>
        </div>

        <div className="rounded-xl border p-6">
          <h3 className="font-semibold mb-2">
            Filter & Search
          </h3>
          <p className="text-sm opacity-80">
            Quickly find APIs using search, category, authentication,
            and sorting options.
          </p>
        </div>

        <div className="rounded-xl border p-6">
          <h3 className="font-semibold mb-2">
            Developer Friendly
          </h3>
          <p className="text-sm opacity-80">
            Each API includes usage context, base URLs, and common use
            cases to help you get started faster.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <p className="mb-4 text-lg opacity-80">
          Ready to explore?
        </p>
        <a
          href="/apis"
          className="inline-block rounded-md border px-6 py-3"
        >
          View All APIs
        </a>
      </section>
    </section>
  );
}
