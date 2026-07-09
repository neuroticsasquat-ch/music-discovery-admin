import { useState } from "react";
import type { FormEvent } from "react";
import * as pipelinesApi from "../api/pipelines";
import { useAsyncAction } from "../hooks/useAsyncAction";

export function PipelinesPage() {
  const mbidResolution = useAsyncAction(pipelinesApi.runMbidResolution);
  const preview = useAsyncAction(pipelinesApi.previewWeeklySet);

  const [userId, setUserId] = useState("");
  const [week, setWeek] = useState("");

  async function handlePreview(event: FormEvent) {
    event.preventDefault();
    await preview.run(userId, week.trim() || undefined);
  }

  return (
    <div className="page">
      <h1>Pipelines</h1>
      <p className="muted">
        Admin QA surfaces. MBID resolution runs for the logged-in user; the
        weekly-set preview is superuser-only and can target any user.
      </p>

      <h2>MBID resolution</h2>
      <button onClick={() => mbidResolution.run()} disabled={mbidResolution.loading}>
        {mbidResolution.loading ? "Running…" : "Run mbid-resolution"}
      </button>
      {mbidResolution.error && <p className="error">{mbidResolution.error}</p>}
      {mbidResolution.data !== undefined && (
        <pre>{JSON.stringify(mbidResolution.data, null, 2)}</pre>
      )}

      <h2>Preview weekly set</h2>
      <p className="muted">
        Superuser-only. Runs the exact weekly-set computation the precompute pass
        runs and returns the album-level email payload <em>without persisting it</em> —
        it never enters the user's recommendation history.
      </p>
      <form onSubmit={handlePreview}>
        <label>
          User ID
          <input
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="e.g. 0f612317-71c9-4b98-95d1-1d4dc3b9d7f9"
            required
          />
        </label>
        <label>
          Week (optional)
          <input
            value={week}
            onChange={(e) => setWeek(e.target.value)}
            placeholder="ISO week, e.g. 2026-W28 — defaults to current"
          />
        </label>
        {preview.error && <p className="error">{preview.error}</p>}
        <button type="submit" disabled={preview.loading}>
          {preview.loading ? "Previewing…" : "Preview"}
        </button>
      </form>
      {preview.data !== undefined && (
        <pre>{JSON.stringify(preview.data, null, 2)}</pre>
      )}
    </div>
  );
}
