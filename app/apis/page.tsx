import { getAllApis } from "../lib/apis";
import ApiBrowser from "./ApiBrowser";

export const revalidate = 3600;

export default function ApisPage() {
  const apis = getAllApis();

  return (
    <section className="space-y-10">
      {/* Header + Explore More */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Browse Public APIs
          </h1>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">
            A curated collection of free and public APIs for developers.
          </p>
        </div>

        {/* Explore more CTA */}
        <a
          href="/apis/more"
          className="self-start sm:self-auto rounded-lg border px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
        >
          Explore more APIs →
        </a>
      </div>

      {/* API Browser */}
      <ApiBrowser apis={apis} />
    </section>
  );
}
