import data from "../data/apiss.json";

export type MoreApi = {
  api_name: string;
  category: string;
  base_url: string;
  description: string;
  authentication_type: string;
};

export function getMoreApis(): MoreApi[] {
  return data.more_remaining_apis;
}
