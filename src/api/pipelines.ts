import { apiFetch } from "./client";

export function runMbidResolution(): Promise<unknown> {
  return apiFetch("/mbid-resolution/run", { method: "POST" });
}

/** Superuser-only preview of a user's weekly-set email payload. Runs the exact
 * precompute computation without persisting it (NEU-636), superseding the
 * retired on-demand `POST /recommendations/generate`. `week` is an optional ISO
 * week (e.g. "2026-W28"); when omitted the backend uses the current week.
 *
 * `numSeeds`/`numAlsoExplore` are optional experimentation overrides — leave
 * them unset and the preview mirrors the emailed set's configured counts; set
 * them and the preview deliberately diverges from what ships. */
export function previewWeeklySet(
  userId: string,
  week?: string,
  numSeeds?: number,
  numAlsoExplore?: number,
): Promise<unknown> {
  return apiFetch("/admin/weekly-set/preview", {
    method: "POST",
    query: {
      user_id: userId,
      week,
      num_seeds: numSeeds,
      num_also_explore: numAlsoExplore,
    },
  });
}
