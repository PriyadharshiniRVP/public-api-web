import { getAllApis } from "./lib/apis";

export default function sitemap() {
  const apis = getAllApis();

  return [
    { url: "https://your-vercel-url.vercel.app" },
    { url: "https://your-vercel-url.vercel.app/apis" },
    ...apis.map(api => ({
      url: `https://your-vercel-url.vercel.app/apis/${api.slug}`,
    })),
  ];
}
