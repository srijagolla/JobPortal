// src/pages/Profile.jsx  — improved version
// Better card layout, initials avatar, edit button skeleton

import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";

function Profile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fullName    = user.fullname || user.fullName || user.name || user.username || "User";
  const email       = user.registeredEmail || user.email || user.mail || "—";
  const phone       = user.phoneNumber || user.phone || user.mobile || "—";
  const role        = (user.role || "User");
  const initials    = fullName.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);

  const ROLE_CLASS = {
    ADMIN:   "prof-role--admin",
    MANAGER: "prof-role--manager",
    USER:    "prof-role--user",
  };
  const roleClass = ROLE_CLASS[role.toUpperCase()] || "prof-role--user";

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard-content">
      <div className="profile-page">
        <div className="prof-card">
          {/* Banner */}
          <div className="prof-banner" aria-hidden="true" />

          <div className="prof-body">
            {/* Avatar */}
            <div className="prof-avatar" aria-label={`Profile avatar for ${fullName}`}>
              {initials}
            </div>

            <h1 className="prof-name">{fullName}</h1>
            <span className={`prof-role-badge ${roleClass}`}>{role}</span>

            <hr className="prof-divider" />

            {/* Details */}
            <dl className="prof-details">
              <div className="prof-detail-row">
                <div className="prof-detail-icon" aria-hidden="true">👤</div>
                <div>
                  <dt className="prof-detail-lbl">Full name</dt>
                  <dd className="prof-detail-val">{fullName}</dd>
                </div>
              </div>

              <div className="prof-detail-row">
                <div className="prof-detail-icon" aria-hidden="true">📧</div>
                <div>
                  <dt className="prof-detail-lbl">Email address</dt>
                  <dd className="prof-detail-val">{email}</dd>
                </div>
              </div>

              <div className="prof-detail-row">
                <div className="prof-detail-icon" aria-hidden="true">📱</div>
                <div>
                  <dt className="prof-detail-lbl">Phone number</dt>
                  <dd className="prof-detail-val">{phone}</dd>
                </div>
              </div>

              <div className="prof-detail-row">
                <div className="prof-detail-icon" aria-hidden="true">🔐</div>
                <div>
                  <dt className="prof-detail-lbl">Role</dt>
                  <dd className="prof-detail-val">{role} — full system access</dd>
                </div>
              </div>
            </dl>

            {/* Actions */}
            <div className="prof-actions">
              <button
                className="prof-btn prof-btn--primary"
                type="button"
                onClick={() => alert("Edit profile coming soon!")}
              >
                Edit profile
              </button>
              <button
                className="prof-btn prof-btn--danger"
                type="button"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;