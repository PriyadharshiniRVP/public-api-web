export default function About() {
  return (
    <section className="max-w-3xl space-y-8">
      {/* Heading */}
      <div>
        <h1 className="text-3xl font-bold">
          About Public API Hub
        </h1>
        <p className="mt-2 opacity-70">
          A simple, developer-focused directory for discovering public APIs.
        </p>
      </div>

      {/* Description */}
      <p className="opacity-80">
        Public API Hub is a curated collection of free and publicly available
        APIs designed to help developers and creators quickly find the right
        tools for their projects.
      </p>

      <p className="opacity-80">
        The platform focuses on clarity and usability by providing essential
        information such as API descriptions, authentication requirements,
        base URLs, and usage context all in one place.
      </p>

      <p className="opacity-80">
        APIs are organized to make browsing, searching, and comparison easy,
        whether you are building a prototype, learning a new technology, or
        integrating third-party services into production applications.
      </p>

      {/* Explore more APIs */}
      <section className="rounded-xl border border-dashed p-6 space-y-3">
        <h2 className="text-lg font-semibold">
          Exploring beyond the curated list
        </h2>
        <p className="text-sm opacity-80">
          Public API Hub is designed to scale. Alongside the curated directory,
          additional public APIs are continuously being explored and will be
          added to expand coverage across more domains.
        </p>

        <a
          href="/apis/more"
          className="inline-block text-sm font-medium underline"
        >
          Explore more APIs →
        </a>
      </section>
    </section>
  );
}
