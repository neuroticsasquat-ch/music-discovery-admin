import { useEffect } from "react";
import * as tasteProfileApi from "../api/tasteProfile";
import { useAsyncAction } from "../hooks/useAsyncAction";

export function TasteProfilePage() {
  const list = useAsyncAction(tasteProfileApi.listTasteProfile);
  const mute = useAsyncAction(tasteProfileApi.muteArtist);
  const unmute = useAsyncAction(tasteProfileApi.unmuteArtist);

  useEffect(() => {
    list.run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleToggle(artistMbid: string, muted: boolean) {
    if (muted) {
      await unmute.run(artistMbid);
    } else {
      await mute.run(artistMbid);
    }
    list.run();
  }

  return (
    <div className="page">
      <h1>Taste profile</h1>
      {list.loading && <p className="muted">Loading…</p>}
      {list.error && <p className="error">{list.error}</p>}
      {(mute.error || unmute.error) && (
        <p className="error">{mute.error ?? unmute.error}</p>
      )}
      {list.data && (
        <table>
          <thead>
            <tr>
              <th>Artist</th>
              <th>Muted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.data.map((artist) => (
              <tr key={artist.artist_mbid}>
                <td>{artist.artist_name}</td>
                <td>{artist.muted ? "yes" : "no"}</td>
                <td>
                  <button
                    onClick={() => handleToggle(artist.artist_mbid, artist.muted)}
                    disabled={mute.loading || unmute.loading}
                  >
                    {artist.muted ? "Unmute" : "Mute"}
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
