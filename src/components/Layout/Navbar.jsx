import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <nav>
      <Link to="/explore">
        Explore
      </Link>

      <Link to="/bucket-list">
        Bucket List
      </Link>

      <button onClick={logout}>
        Logout
      </button>
    </nav>
  );
}