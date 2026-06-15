// src/pages/Login.jsx
// FIX: saves the entire response.data as "user" in localStorage.
// Dashboard, Sidebar, Navbar all read from this one "user" key.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    try {
      const response = await API.post("/auth/login", { email, password });

      // Save the FULL user object — role, name, email all in one place
      // Dashboard/Sidebar/Navbar all read: JSON.parse(localStorage.getItem("user"))
      localStorage.setItem("user", JSON.stringify(response.data));

      navigate("/home/dashboard");

    } catch {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={loginUser}>Login</button>

        <p>
          New to the website?
          <Link to="/signup"> Signup </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;