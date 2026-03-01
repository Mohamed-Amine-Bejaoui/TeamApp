import { NavLink, useNavigate } from "react-router-dom";
import "../Styles/Navbar.css";

const NAV_LINKS = {
  player: [
    { to: "/home",          label: "Home" },
    { to: "/profile",       label: "My Profile" },
    { to: "/events",        label: "Events" },
    { to: "/announcements", label: "Announcements" },
  ],
  coach: [
    { to: "/home",          label: "Home" },
    { to: "/players",       label: "Players" },
    { to: "/events",        label: "Events" },
    { to: "/announcements", label: "Announcements" },
  ],
  admin: [
    { to: "/home",          label: "Home" },
    { to: "/pending",       label: "Pending Users" },
    { to: "/players",       label: "Players" },
    { to: "/events",        label: "Events" },
    { to: "/announcements", label: "Announcements" },
  ],
};

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const links = NAV_LINKS[user?.role] || [];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <span className="navbar-logo">⚡ SQUAD</span>

      <div className="navbar-links">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `navbar-link ${isActive ? "navbar-link--active" : ""}`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>

      <div className="navbar-right">
        <span className="navbar-user">{user?.name}</span>
        <span className={`navbar-role navbar-role--${user?.role}`}  style={{color: "#e8f43a" }}>
          {user?.role}
        </span>
        <button className="navbar-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}