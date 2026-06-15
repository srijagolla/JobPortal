// src/components/Sidebar.jsx
// Reads role from localStorage (saved by Login.jsx as part of the "user" object).
// Routes match App.jsx exactly: /home/dashboard, /home/jobs, /home/applications,
// /home/users (UserManager), /home/profile

import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../styles/Sidebar.css";

// Nav per role — paths MUST match your App.jsx <Route path="..."> values
const NAV = {
  ADMIN: [
    { to: "/home/dashboard",    label: "Dashboard"    },
    { to: "/home/jobs",         label: "Jobs"         },
    { to: "/home/applications", label: "Applications" },
    { to: "/home/users",        label: "User Manager" },
    { to: "/home/profile",      label: "My Profile"   },
  ],
  MANAGER: [
    { to: "/home/dashboard",    label: "Dashboard"    },
    { to: "/home/jobs",         label: "Jobs"         },
    { to: "/home/applications", label: "Applications" },
    { to: "/home/profile",      label: "My Profile"   },
  ],
  USER: [
    { to: "/home/dashboard",    label: "Dashboard"    },
    { to: "/home/jobs",         label: "Jobs"         },
    { to: "/home/applications", label: "Applications" },
    { to: "/home/profile",      label: "My Profile"   },
  ],
};

function Sidebar() {
  const [role, setRole] = useState("USER");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const user = JSON.parse(stored);
      const r = (user.role || "USER").toUpperCase();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRole(r);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const links = NAV[role] || NAV.USER;

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__brand-text">JobList Portal</span>
        <div className="sidebar__brand-bar" />
      </div>

      <nav className="sidebar__nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `sidebar__link${isActive ? " sidebar__link--active" : ""}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button className="sidebar__logout" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;