import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import * as accountApi from "../api/account";
import { useAuth } from "../context/AuthContext";
import { useAsyncAction } from "../hooks/useAsyncAction";

export function AccountPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const profile = useAsyncAction(accountApi.getAccount);
  const updateProfile = useAsyncAction(accountApi.updateAccount);
  const preferences = useAsyncAction(accountApi.getPreferences);
  const updatePreferences = useAsyncAction(accountApi.updatePreferences);
  const deleteAccount = useAsyncAction(accountApi.deleteAccount);

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    profile.run();
    preferences.run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (profile.data) {
      setDisplayName(profile.data.display_name ?? "");
      setEmail(profile.data.email);
    }
  }, [profile.data]);

  async function handleProfileSubmit(event: FormEvent) {
    event.preventDefault();
    await updateProfile.run({ display_name: displayName || null, email });
    profile.run();
  }

  async function handleTogglePreference(key: "weekly_email_opt_in" | "weekly_email_paused") {
    if (!preferences.data) return;
    await updatePreferences.run({ [key]: !preferences.data[key] });
    preferences.run();
  }

  async function handleDelete() {
    await deleteAccount.run();
    await logout();
    navigate("/login");
  }

  return (
    <div className="page">
      <h1>Account</h1>

      <h2>Profile</h2>
      {profile.loading && <p className="muted">Loading…</p>}
      {profile.error && <p className="error">{profile.error}</p>}
      {profile.data && (
        <form onSubmit={handleProfileSubmit}>
          <label>
            Display name
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          {updateProfile.error && <p className="error">{updateProfile.error}</p>}
          <button type="submit" disabled={updateProfile.loading}>
            {updateProfile.loading ? "Saving…" : "Save profile"}
          </button>
        </form>
      )}

      <h2>Notification preferences</h2>
      {preferences.error && <p className="error">{preferences.error}</p>}
      {preferences.data && (
        <table>
          <tbody>
            <tr>
              <td>Weekly email opt-in</td>
              <td>{preferences.data.weekly_email_opt_in ? "on" : "off"}</td>
              <td>
                <button
                  onClick={() => handleTogglePreference("weekly_email_opt_in")}
                  disabled={updatePreferences.loading}
                >
                  Toggle
                </button>
              </td>
            </tr>
            <tr>
              <td>Weekly email paused</td>
              <td>{preferences.data.weekly_email_paused ? "on" : "off"}</td>
              <td>
                <button
                  onClick={() => handleTogglePreference("weekly_email_paused")}
                  disabled={updatePreferences.loading}
                >
                  Toggle
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      )}

      <h2>Danger zone</h2>
      {!confirmDelete ? (
        <button className="danger" onClick={() => setConfirmDelete(true)}>
          Delete account
        </button>
      ) : (
        <div>
          <p>This soft-deletes the account and frees its email. Are you sure?</p>
          {deleteAccount.error && <p className="error">{deleteAccount.error}</p>}
          <button className="danger" onClick={handleDelete} disabled={deleteAccount.loading}>
            {deleteAccount.loading ? "Deleting…" : "Confirm delete"}
          </button>{" "}
          <button onClick={() => setConfirmDelete(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
}
