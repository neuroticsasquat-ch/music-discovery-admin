import { apiFetch } from "./client";
import type { FeedbackEntry, FeedbackSubmitRequest } from "../types";

export function listFeedback(): Promise<FeedbackEntry[]> {
  return apiFetch<FeedbackEntry[]>("/feedback");
}

export function submitFeedback(payload: FeedbackSubmitRequest): Promise<FeedbackEntry> {
  return apiFetch<FeedbackEntry>("/feedback", { method: "POST", json: payload });
}

export function deleteFeedback(id: string): Promise<{ status: string; id: string }> {
  return apiFetch(`/feedback/${id}`, { method: "DELETE" });
}
