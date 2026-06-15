// src/App.jsx — updated routing with Landing page
// "/" → Landing page
// "/login" → Login
// "/signup" → Signup
// "/home/*" → authenticated layout

import { Routes, Route } from "react-router-dom";

import Landing      from "./pages/Landing";
import Login        from "./pages/Login";
import Signup       from "./pages/Signup";
import Dashboard    from "./pages/Dashboard";
import JobList      from "./pages/JobList";
import Applications from "./pages/Applications";
import Profile      from "./pages/Profile";
import UserManager  from "./pages/UserManager";
import Layout       from "./components/Layout";

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/"       element={<Landing />} />
      <Route path="/login"  element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Authenticated */}
      <Route path="/home" element={<Layout />}>
        <Route path="dashboard"    element={<Dashboard />} />
        <Route path="jobs"         element={<JobList />} />
        <Route path="applications" element={<Applications />} />
        <Route path="users"        element={<UserManager />} />
        <Route path="profile"      element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default App;