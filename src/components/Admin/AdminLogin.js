import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { server_request, REQUEST_TYPE } from "../../axios"; 
import "./AdminLogin.css";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    try {
      const response = await server_request(
        REQUEST_TYPE.POST,
        "/admin/adminLogin",
        { email, password }
      );

      const admin = response.data;

      // Save admin details in localStorage
      localStorage.setItem("role", "ADMIN"); // Hardcode since this is always admin
      localStorage.setItem("email", admin.email);
      localStorage.setItem("name", admin.name);
      localStorage.setItem("adminId", admin.id);

      navigate("/admin-dashboard");
    } catch (err) {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="admin-login-page">
      {/* Left Side - Welcome */}
      <div className="left-side">
        <h1 className="main-title">
          🗂️ Welcome<br />
          <span className="to-text">To</span><br />
          Leave Management System
        </h1>
      </div>

      {/* Right Side - Login Box */}
      <div className="admin-login-container">
        <h1 className="main-title">👮 Admin Login</h1>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>🔑 Login</button>

        {error && <p className="error">{error}</p>}

        {/* Back Button */}
        <button className="back-button" onClick={() => navigate("/")}>
          ← Back
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
