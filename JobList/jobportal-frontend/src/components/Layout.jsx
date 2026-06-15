// src/components/Layout.jsx
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Fixed sidebar — 260px wide */}
      <Sidebar />

      {/* Main area: sits to the right of sidebar */}
      <div
        style={{
          marginLeft: "260px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "#f4f6f9",
          minHeight: "100vh",
        }}
      >
        {/* Sticky navbar — 60px tall */}
        <Navbar />

        {/* Page content starts BELOW the navbar */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;