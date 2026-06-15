// src/pages/Dashboard.jsx  — improved version
// Quick actions are now real navigation links, not dead buttons.
// All three role dashboards updated.

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

// ── Helpers ────────────────────────────────────────────────────────────────
function MetricCard({ label, value, sub, color, to }) {
  const navigate = useNavigate();
  return (
    <div
      className={`db-metric db-metric--${color}`}
      onClick={() => to && navigate(to)}
      role={to ? "button" : undefined}
      tabIndex={to ? 0 : undefined}
      onKeyDown={(e) => e.key === "Enter" && to && navigate(to)}
      style={{ cursor: to ? "pointer" : "default" }}
    >
      <p className="db-metric__label">{label}</p>
      <p className="db-metric__value">{value}</p>
      {sub && <p className="db-metric__sub">{sub}</p>}
    </div>
  );
}

function Badge({ text, type }) {
  return <span className={`db-badge db-badge--${type}`}>{text}</span>;
}

function InfoRow({ label, right, badge }) {
  return (
    <div className="db-row">
      <span className="db-row__label">{label}</span>
      {badge
        ? <Badge text={badge.text} type={badge.type} />
        : <span className="db-row__val">{right}</span>}
    </div>
  );
}

function InfoCard({ title, icon, children }) {
  return (
    <div className="db-card">
      <div className="db-card__head">
        <span aria-hidden="true">{icon}</span>
        <h3 className="db-card__title">{title}</h3>
      </div>
      {children}
    </div>
  );
}

/** Each quick action is a real button that navigates or triggers an action */
function QuickAction({ icon, label, desc, to, onClick }) {
  const navigate = useNavigate();
  const handleClick = () => {
    if (to) navigate(to);
    else if (onClick) onClick();
  };
  return (
    <button
      className="db-action"
      onClick={handleClick}
      type="button"
      aria-label={`${label}: ${desc}`}
    >
      <span className="db-action__icon" aria-hidden="true">{icon}</span>
      <span className="db-action__label">{label}</span>
      {desc && <span className="db-action__desc">{desc}</span>}
    </button>
  );
}

function SectionTitle({ children }) {
  return <p className="db-section-title">{children}</p>;
}

function ProfileProgress({ percent }) {
  return (
    <div className="db-progress" role="status" aria-label={`Profile ${percent}% complete`}>
      <div className="db-progress__row">
        <span>Profile completion</span>
        <span className="db-progress__pct">{percent}%</span>
      </div>
      <div className="db-progress__bar">
        <div
          className="db-progress__fill"
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      <p className="db-progress__tip">
        Add your skills and resume to get noticed by employers.
      </p>
    </div>
  );
}

// ── Admin ──────────────────────────────────────────────────────────────────
function AdminDashboard({ username }) {
  return (
    <div className="db-body">
      <div className="db-welcome">
        <div>
          <h2 className="db-welcome__name">Welcome, {username} 👋</h2>
          <p className="db-welcome__sub">
            Full system overview — manage users, jobs, and applications.
          </p>
        </div>
        <span className="db-welcome__role db-welcome__role--admin">Admin</span>
      </div>

      <div className="db-metrics">
        <MetricCard label="Total users"   value="1,284" sub="+23 this week"       color="blue"   to="/home/users" />
        <MetricCard label="Active jobs"   value="142"   sub="18 pending review"   color="green"  to="/home/jobs" />
        <MetricCard label="Applications"  value="3,560" sub="This month"           color="purple" to="/home/applications" />
        <MetricCard label="Hired"         value="87"    sub="↑ 12% vs last month" color="amber" />
      </div>

      <SectionTitle>Quick actions</SectionTitle>
      <div className="db-actions">
        <QuickAction icon="👤" label="Add user"     desc="Create account"   to="/home/users" />
        <QuickAction icon="📋" label="Review jobs"  desc="18 pending"       to="/home/jobs" />
        <QuickAction icon="📊" label="Applications" desc="View all"         to="/home/applications" />
        <QuickAction icon="⚙️" label="My profile"   desc="Account settings" to="/home/profile" />
      </div>

      <div className="db-cards">
        <InfoCard title="Recent users" icon="👥">
          <InfoRow label="Priya Sharma" badge={{ text: "Job seeker", type: "blue"  }} />
          <InfoRow label="Rahul Mehta"  badge={{ text: "Manager",    type: "green" }} />
          <InfoRow label="Anika Rao"    badge={{ text: "Job seeker", type: "blue"  }} />
          <InfoRow label="TechCorp HR"  badge={{ text: "Pending",    type: "amber" }} />
        </InfoCard>

        <InfoCard title="Jobs pending approval" icon="📝">
          <InfoRow label="Senior dev · TechCorp"   badge={{ text: "Review",   type: "amber" }} />
          <InfoRow label="UI designer · PixelLab"  badge={{ text: "Review",   type: "amber" }} />
          <InfoRow label="Data analyst · DataFlow" badge={{ text: "Approved", type: "green" }} />
          <InfoRow label="QA tester · SoftWave"    badge={{ text: "Flagged",  type: "red"   }} />
        </InfoCard>

        <InfoCard title="System activity" icon="📈">
          <InfoRow label="Logins today"      right="342" />
          <InfoRow label="New signups"       right="18"  />
          <InfoRow label="Jobs posted"       right="7"   />
          <InfoRow label="Reports generated" right="4"   />
        </InfoCard>
      </div>
    </div>
  );
}

// ── Manager ────────────────────────────────────────────────────────────────
function ManagerDashboard({ username }) {
  return (
    <div className="db-body">
      <div className="db-welcome">
        <div>
          <h2 className="db-welcome__name">Welcome, {username} 👋</h2>
          <p className="db-welcome__sub">
            You have 5 active listings and 34 new applicants today.
          </p>
        </div>
        <span className="db-welcome__role db-welcome__role--manager">Manager</span>
      </div>

      <div className="db-metrics">
        <MetricCard label="My job posts" value="5"   sub="2 closing soon"     color="blue"   to="/home/jobs" />
        <MetricCard label="Applicants"   value="128" sub="34 new today"        color="green"  to="/home/applications" />
        <MetricCard label="Shortlisted"  value="21"  sub="Across all jobs"     color="purple" to="/home/applications" />
        <MetricCard label="Interviews"   value="6"   sub="Scheduled this week" color="amber" />
      </div>

      <SectionTitle>Quick actions</SectionTitle>
      <div className="db-actions">
        <QuickAction icon="➕" label="Post new job"       desc="New listing"      to="/home/jobs" />
        <QuickAction icon="👥" label="View applicants"    desc="128 total"        to="/home/applications" />
        <QuickAction icon="📅" label="Schedule interview" desc="6 this week" />
        <QuickAction icon="👤" label="My profile"         desc="Account settings" to="/home/profile" />
      </div>

      <div className="db-cards">
        <InfoCard title="My job listings" icon="💼">
          <InfoRow label="Senior developer" badge={{ text: "Active",       type: "green" }} />
          <InfoRow label="UI/UX designer"   badge={{ text: "Active",       type: "green" }} />
          <InfoRow label="Project manager"  badge={{ text: "Closing soon", type: "amber" }} />
          <InfoRow label="QA engineer"      badge={{ text: "Closed",       type: "red"   }} />
        </InfoCard>

        <InfoCard title="Recent applicants" icon="🙋">
          <InfoRow label="Anika Rao · Sr. Dev" badge={{ text: "New",         type: "blue"  }} />
          <InfoRow label="Kiran Patel · UI"    badge={{ text: "Shortlisted", type: "green" }} />
          <InfoRow label="Deepa Nair · PM"     badge={{ text: "New",         type: "blue"  }} />
          <InfoRow label="Arjun Verma · QA"    badge={{ text: "Interview",   type: "amber" }} />
        </InfoCard>

        <InfoCard title="Upcoming interviews" icon="📅">
          <InfoRow label="Arjun Verma"  right="Mon, 10 AM" />
          <InfoRow label="Kiran Patel"  right="Tue, 2 PM"  />
          <InfoRow label="Meera Joshi"  right="Wed, 11 AM" />
          <InfoRow label="Sanjay Kumar" right="Thu, 4 PM"  />
        </InfoCard>
      </div>
    </div>
  );
}

// ── User ───────────────────────────────────────────────────────────────────
function UserDashboard({ username }) {
  return (
    <div className="db-body">
      <div className="db-welcome">
        <div>
          <h2 className="db-welcome__name">Welcome, {username} 👋</h2>
          <p className="db-welcome__sub">Keep applying — your dream job is out there!</p>
        </div>
        <span className="db-welcome__role db-welcome__role--user">Job seeker</span>
      </div>

      <div className="db-metrics">
        <MetricCard label="Applied jobs" value="12" sub="This month"        color="blue"   to="/home/applications" />
        <MetricCard label="Saved jobs"   value="7"  sub="2 closing soon"    color="amber"  to="/home/jobs" />
        <MetricCard label="Shortlisted"  value="3"  sub="Awaiting response" color="green"  to="/home/applications" />
        <MetricCard label="Interviews"   value="1"  sub="This week"         color="purple" />
      </div>

      <ProfileProgress percent={70} />

      <SectionTitle>Quick actions</SectionTitle>
      <div className="db-actions">
        <QuickAction icon="🔍" label="Browse jobs"      desc="Explore listings"   to="/home/jobs" />
        <QuickAction icon="📄" label="My applications"  desc="Track status"       to="/home/applications" />
        <QuickAction icon="🔖" label="Saved jobs"       desc="2 closing soon"     to="/home/jobs" />
        <QuickAction icon="👤" label="Edit profile"     desc="70% complete"       to="/home/profile" />
      </div>

      <div className="db-cards">
        <InfoCard title="My applications" icon="📄">
          <InfoRow label="Frontend dev · Zoho"   badge={{ text: "Under review", type: "amber" }} />
          <InfoRow label="React dev · Infosys"   badge={{ text: "Shortlisted",  type: "green" }} />
          <InfoRow label="UI dev · Wipro"        badge={{ text: "Applied",      type: "blue"  }} />
          <InfoRow label="JS dev · TCS"          badge={{ text: "Rejected",     type: "red"   }} />
        </InfoCard>

        <InfoCard title="Saved jobs" icon="🔖">
          <InfoRow label="Sr. dev · Google"      badge={{ text: "Closing soon", type: "amber" }} />
          <InfoRow label="UI designer · Swiggy"  badge={{ text: "Open",         type: "green" }} />
          <InfoRow label="Full stack · Flipkart" badge={{ text: "Open",         type: "green" }} />
        </InfoCard>

        <InfoCard title="Recommended for you" icon="💡">
          <InfoRow label="React dev · Razorpay" badge={{ text: "New",  type: "blue"  }} />
          <InfoRow label="Frontend · Cred"      badge={{ text: "New",  type: "blue"  }} />
          <InfoRow label="UI eng · Meesho"      badge={{ text: "Open", type: "green" }} />
        </InfoCard>
      </div>
    </div>
  );
}

// ── Main export ────────────────────────────────────────────────────────────
function Dashboard() {
  const [role, setRole]         = useState("");
  const [username, setUsername] = useState("User");

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const user = JSON.parse(stored);
      setRole((user.role || "USER").toUpperCase());
      setUsername(
        user.fullname || user.fullName || user.name ||
        user.username || user.email    || "User"
      );
    }
  }, []);

  if (!role) return <p style={{ padding: "2rem" }}>Loading...</p>;

  return (
    <div className="dashboard-content">
      {role === "ADMIN"   && <AdminDashboard   username={username} />}
      {role === "MANAGER" && <ManagerDashboard username={username} />}
      {role === "USER"    && <UserDashboard    username={username} />}
    </div>
  );
}

export default Dashboard;