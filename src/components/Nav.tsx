import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Nav() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) return null;

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <nav>
      <Link to="/account">Account</Link>
      <Link to="/sources">Sources</Link>
      <Link to="/taste-profile">Taste Profile</Link>
      <Link to="/pipelines">Pipelines</Link>
      <Link to="/feedback">Feedback</Link>
      <span className="spacer" />
      <button onClick={handleLogout}>Log out</button>
    </nav>
  );
}
