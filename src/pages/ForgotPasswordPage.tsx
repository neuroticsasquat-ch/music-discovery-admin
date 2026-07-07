import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import * as authApi from "../api/auth";
import { ApiError } from "../api/client";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await authApi.forgotPassword(email);
      setSent(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <h1>Forgot password</h1>
      {sent ? (
        <p>
          If that email is registered, a reset token was sent (check the backend's
          console log in dev — no email provider is configured by default).
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "Sending…" : "Send reset token"}
          </button>
        </form>
      )}
      <p className="muted">
        <Link to="/reset-password">Have a token already?</Link> ·{" "}
        <Link to="/login">Back to login</Link>
      </p>
    </div>
  );
}
