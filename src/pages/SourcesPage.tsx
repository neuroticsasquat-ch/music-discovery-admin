import { useEffect } from "react";
import * as accountApi from "../api/account";
import { useAsyncAction } from "../hooks/useAsyncAction";
import type { SourceStatus } from "../types";

function SourceRow({
  name,
  status,
  onSync,
  onDisconnect,
  syncing,
  disconnecting,
}: {
  name: "lastfm" | "discogs";
  status: SourceStatus;
  onSync: () => void;
  onDisconnect: () => void;
  syncing: boolean;
  disconnecting: boolean;
}) {
  return (
    <tr>
      <td>{name}</td>
      <td>{status.linked ? `linked (${status.username})` : "not linked"}</td>
      <td>{status.last_synced_at ?? "never"}</td>
      <td>
        <button onClick={onSync} disabled={!status.linked || syncing}>
          {syncing ? "Syncing…" : "Sync now"}
        </button>{" "}
        <button
          className="danger"
          onClick={onDisconnect}
          disabled={!status.linked || disconnecting}
        >
          {disconnecting ? "Disconnecting…" : "Disconnect"}
        </button>
      </td>
    </tr>
  );
}

export function SourcesPage() {
  const status = useAsyncAction(accountApi.getSourcesStatus);
  const syncLastfm = useAsyncAction(accountApi.syncLastfm);
  const syncDiscogs = useAsyncAction(accountApi.syncDiscogs);
  const disconnectLastfm = useAsyncAction(() => accountApi.disconnectSource("lastfm"));
  const disconnectDiscogs = useAsyncAction(() => accountApi.disconnectSource("discogs"));

  useEffect(() => {
    status.run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSyncLastfm() {
    await syncLastfm.run();
    status.run();
  }
  async function handleSyncDiscogs() {
    await syncDiscogs.run();
    status.run();
  }
  async function handleDisconnectLastfm() {
    await disconnectLastfm.run();
    status.run();
  }
  async function handleDisconnectDiscogs() {
    await disconnectDiscogs.run();
    status.run();
  }

  return (
    <div className="page">
      <h1>Connected sources</h1>
      <p className="muted">
        Note: "Connect" isn't available here yet — <code>GET /auth/lastfm</code> and{" "}
        <code>GET /auth/discogs</code> require the bearer token as an Authorization
        header, which a browser's top-level OAuth redirect can't send. Status, sync, and
        disconnect all work below; linking a new account currently requires a backend
        change (out of scope for this tool).
      </p>

      {status.loading && <p className="muted">Loading…</p>}
      {status.error && <p className="error">{status.error}</p>}
      {syncLastfm.error && <p className="error">Last.fm sync: {syncLastfm.error}</p>}
      {syncDiscogs.error && <p className="error">Discogs sync: {syncDiscogs.error}</p>}
      {disconnectLastfm.error && (
        <p className="error">Last.fm disconnect: {disconnectLastfm.error}</p>
      )}
      {disconnectDiscogs.error && (
        <p className="error">Discogs disconnect: {disconnectDiscogs.error}</p>
      )}

      {status.data && (
        <table>
          <thead>
            <tr>
              <th>Source</th>
              <th>Status</th>
              <th>Last synced</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <SourceRow
              name="lastfm"
              status={status.data.lastfm}
              onSync={handleSyncLastfm}
              onDisconnect={handleDisconnectLastfm}
              syncing={syncLastfm.loading}
              disconnecting={disconnectLastfm.loading}
            />
            <SourceRow
              name="discogs"
              status={status.data.discogs}
              onSync={handleSyncDiscogs}
              onDisconnect={handleDisconnectDiscogs}
              syncing={syncDiscogs.loading}
              disconnecting={disconnectDiscogs.loading}
            />
          </tbody>
        </table>
      )}

      {syncLastfm.data && <pre>{JSON.stringify(syncLastfm.data, null, 2)}</pre>}
      {syncDiscogs.data && <pre>{JSON.stringify(syncDiscogs.data, null, 2)}</pre>}
    </div>
  );
}
