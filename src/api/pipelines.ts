import { apiFetch } from "./client";
import type { RecommendationsQuery } from "../types";

export function runMbidResolution(): Promise<unknown> {
  return apiFetch("/mbid-resolution/run", { method: "POST" });
}

export function generateRecommendations(
  numSeeds: number,
  numAlsoExplore: number,
): Promise<unknown> {
  return apiFetch("/recommendations/generate", {
    method: "POST",
    query: { num_seeds: numSeeds, num_also_explore: numAlsoExplore },
  });
}

export function queryRecommendations(params: RecommendationsQuery): Promise<unknown> {
  const { seed_mbid, ...rest } = params;
  return apiFetch("/recommendations", {
    query: { seed_mbid, ...rest },
  });
}
