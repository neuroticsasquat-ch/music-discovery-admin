import { apiFetch } from "./client";
import type {
  AccountProfile,
  NotificationPreferences,
  SourcesStatus,
  SyncResult,
  UpdatePreferencesRequest,
  UpdateProfileRequest,
} from "../types";

export function getAccount(): Promise<AccountProfile> {
  return apiFetch<AccountProfile>("/account");
}

export function updateAccount(payload: UpdateProfileRequest): Promise<AccountProfile> {
  return apiFetch<AccountProfile>("/account", { method: "PATCH", json: payload });
}

export function deleteAccount(): Promise<{ status: string }> {
  return apiFetch<{ status: string }>("/account", { method: "DELETE" });
}

export function getPreferences(): Promise<NotificationPreferences> {
  return apiFetch<NotificationPreferences>("/account/preferences");
}

export function updatePreferences(
  payload: UpdatePreferencesRequest,
): Promise<NotificationPreferences> {
  return apiFetch<NotificationPreferences>("/account/preferences", {
    method: "PATCH",
    json: payload,
  });
}

export function getSourcesStatus(): Promise<SourcesStatus> {
  return apiFetch<SourcesStatus>("/account/sources");
}

export function disconnectSource(
  source: "lastfm" | "discogs",
): Promise<{ status: string; source: string }> {
  return apiFetch(`/account/sources/${source}/disconnect`, { method: "POST" });
}

export function syncLastfm(): Promise<SyncResult> {
  return apiFetch<SyncResult>("/lastfm/sync", { method: "POST" });
}

export function syncDiscogs(): Promise<SyncResult> {
  return apiFetch<SyncResult>("/discogs/sync", { method: "POST" });
}
