import { useState } from "react";
import type { FormEvent } from "react";
import * as pipelinesApi from "../api/pipelines";
import { useAsyncAction } from "../hooks/useAsyncAction";

export function PipelinesPage() {
  const mbidResolution = useAsyncAction(pipelinesApi.runMbidResolution);
  const generate = useAsyncAction(pipelinesApi.generateRecommendations);
  const query = useAsyncAction(pipelinesApi.queryRecommendations);

  const [numSeeds, setNumSeeds] = useState(5);
  const [numAlsoExplore, setNumAlsoExplore] = useState(4);
  const [seedMbid, setSeedMbid] = useState("");

  async function handleGenerate(event: FormEvent) {
    event.preventDefault();
    await generate.run(numSeeds, numAlsoExplore);
  }

  async function handleQuery(event: FormEvent) {
    event.preventDefault();
    await query.run({ seed_mbid: seedMbid });
  }

  return (
    <div className="page">
      <h1>Pipelines</h1>
      <p className="muted">
        These trigger work for the logged-in user only — there is no global/admin
        pipeline trigger in the current backend.
      </p>

      <h2>MBID resolution</h2>
      <button onClick={() => mbidResolution.run()} disabled={mbidResolution.loading}>
        {mbidResolution.loading ? "Running…" : "Run mbid-resolution"}
      </button>
      {mbidResolution.error && <p className="error">{mbidResolution.error}</p>}
      {mbidResolution.data !== undefined && (
        <pre>{JSON.stringify(mbidResolution.data, null, 2)}</pre>
      )}

      <h2>Generate recommendations</h2>
      <form onSubmit={handleGenerate}>
        <label>
          Num seeds
          <input
            type="number"
            min={1}
            max={20}
            value={numSeeds}
            onChange={(e) => setNumSeeds(Number(e.target.value))}
          />
        </label>
        <label>
          Num also-explore
          <input
            type="number"
            min={0}
            max={10}
            value={numAlsoExplore}
            onChange={(e) => setNumAlsoExplore(Number(e.target.value))}
          />
        </label>
        {generate.error && <p className="error">{generate.error}</p>}
        <button type="submit" disabled={generate.loading}>
          {generate.loading ? "Generating…" : "Generate"}
        </button>
      </form>
      {generate.data !== undefined && (
        <pre>{JSON.stringify(generate.data, null, 2)}</pre>
      )}

      <h2>Query recommendations (raw)</h2>
      <p className="muted">
        Power-user form: requires an already-known artist MBID — there's no
        name-search endpoint yet.
      </p>
      <form onSubmit={handleQuery}>
        <label>
          Seed artist MBID
          <input
            value={seedMbid}
            onChange={(e) => setSeedMbid(e.target.value)}
            placeholder="e.g. 0f612317-71c9-4b98-95d1-1d4dc3b9d7f9"
            required
          />
        </label>
        {query.error && <p className="error">{query.error}</p>}
        <button type="submit" disabled={query.loading}>
          {query.loading ? "Querying…" : "Query"}
        </button>
      </form>
      {query.data !== undefined && <pre>{JSON.stringify(query.data, null, 2)}</pre>}
    </div>
  );
}
