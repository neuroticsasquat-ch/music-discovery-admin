import { apiFetch } from "./client";
import type { TasteProfileArtist } from "../types";

export function listTasteProfile(): Promise<TasteProfileArtist[]> {
  return apiFetch<TasteProfileArtist[]>("/taste-profile");
}

export function muteArtist(
  artistMbid: string,
): Promise<{ status: string; artist_mbid: string }> {
  return apiFetch(`/taste-profile/${artistMbid}/mute`, { method: "POST" });
}

export function unmuteArtist(
  artistMbid: string,
): Promise<{ status: string; artist_mbid: string }> {
  return apiFetch(`/taste-profile/${artistMbid}/mute`, { method: "DELETE" });
}
