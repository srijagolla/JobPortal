// src/components/Navbar.jsx
// Shows the logged-in username in the top bar.
// Reads from the same "user" object in localStorage.

import { useEffect, useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [username, setUsername] = useState("User");

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const user = JSON.parse(stored);
      const name =
        user.fullname ||
        user.fullName ||
        user.name     ||
        user.username ||
        user.email    ||
        "User";
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUsername(name);
    }
  }, []);

  return (
    <div className="navbar">
      <span className="navbar__username">{username}</span>
    </div>
  );
}

export default Navbar;