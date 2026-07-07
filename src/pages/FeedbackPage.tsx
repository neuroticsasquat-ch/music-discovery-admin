import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import * as feedbackApi from "../api/feedback";
import { useAsyncAction } from "../hooks/useAsyncAction";

const FEEDBACK_TYPES = ["loved", "not_for_me", "already_know", "more_like_this"];

export function FeedbackPage() {
  const list = useAsyncAction(feedbackApi.listFeedback);
  const submit = useAsyncAction(feedbackApi.submitFeedback);
  const remove = useAsyncAction(feedbackApi.deleteFeedback);

  const [weeklySetId, setWeeklySetId] = useState("");
  const [artistMbid, setArtistMbid] = useState("");
  const [feedbackType, setFeedbackType] = useState(FEEDBACK_TYPES[0]);

  useEffect(() => {
    list.run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await submit.run({
      weekly_set_id: weeklySetId,
      artist_mbid: artistMbid,
      feedback_type: feedbackType,
    });
    list.run();
  }

  async function handleDelete(id: string) {
    await remove.run(id);
    list.run();
  }

  return (
    <div className="page">
      <h1>Feedback</h1>

      <h2>Submit feedback (raw)</h2>
      <p className="muted">
        Power-user form: requires an already-known weekly-set ID and artist MBID —
        there's no endpoint yet that lists pending candidates to pick from.
      </p>
      <form onSubmit={handleSubmit}>
        <label>
          Weekly set ID
          <input
            value={weeklySetId}
            onChange={(e) => setWeeklySetId(e.target.value)}
            required
          />
        </label>
        <label>
          Artist MBID
          <input
            value={artistMbid}
            onChange={(e) => setArtistMbid(e.target.value)}
            required
          />
        </label>
        <label>
          Feedback type
          <select value={feedbackType} onChange={(e) => setFeedbackType(e.target.value)}>
            {FEEDBACK_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        {submit.error && <p className="error">{submit.error}</p>}
        <button type="submit" disabled={submit.loading}>
          {submit.loading ? "Submitting…" : "Submit"}
        </button>
      </form>

      <h2>History</h2>
      {list.loading && <p className="muted">Loading…</p>}
      {list.error && <p className="error">{list.error}</p>}
      {remove.error && <p className="error">{remove.error}</p>}
      {list.data && (
        <table>
          <thead>
            <tr>
              <th>Week</th>
              <th>Artist</th>
              <th>Type</th>
              <th>Scope</th>
              <th>Created</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {list.data.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.week}</td>
                <td>{entry.artist_name}</td>
                <td>{entry.feedback_type}</td>
                <td>{entry.scope ?? "—"}</td>
                <td>{entry.created_at}</td>
                <td>
                  <button
                    className="danger"
                    onClick={() => handleDelete(entry.id)}
                    disabled={remove.loading}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
