import rawData from "../data/apis.json";

export type Api={
    api_name: string;
  category: string;
  base_url: string;
  description: string;
  authentication_type: string;
  slug: string;
}
// Convert "Open Weather Map" → "open-weather-map"
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getAllApis(): Api[] {
  return rawData.apis.map(api => ({
    ...api,
    slug: slugify(api.api_name)
  }));
}

export function getApiBySlug(slug: string): Api | undefined {
  return getAllApis().find(api => api.slug === slug);
}

export function getCategories(): string[] {
  return Array.from(
    new Set(rawData.apis.map(api => api.category))
  );
}
export function getAllCategories() {
  return Array.from(new Set(rawData.apis.map(api => api.category)));
}
