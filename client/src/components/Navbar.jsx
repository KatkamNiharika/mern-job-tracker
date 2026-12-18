import { NavLink, Link, useNavigate } from "react-router-dom";
import { clearSession, getUser } from "../utils/storage";

function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    clearSession();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        Job Tracker
      </Link>

      <div className="navbar-links">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/add-job">Add application</NavLink>
        <span className="navbar-user">{user?.name || "User"}</span>
        <button type="button" className="btn btn-ghost" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
