import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { server_request, REQUEST_TYPE } from "../axios";
import "./UserLogin.css";

const UserLogin = () => {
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
        "/admin/employeeLogin",
        { email, password }
      );

      const user = response.data;
      const role = user.role?.toUpperCase();

      localStorage.setItem("role", role);
      localStorage.setItem("email", user.email);
      localStorage.setItem("name", user.name);
      localStorage.setItem("userId", user.id);

      if (role === "EMPLOYEE") {
        navigate("/employee-dashboard");
      } else if (role === "MANAGER") {
        navigate("/manager-dashboard");
      } else {
        setError("Invalid role.");
      }
    } catch (err) {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="page-container">
      {/* Left Side - Title */}
      <div className="left-side">
        <h1 className="main-title">
          Welcome To Leave Management System
        </h1>
      </div>

      {/* Right Side - Login Box */}
      <div className="login-container">
        <h2 className="sub-title">👮 User Login</h2>
        {error && <p className="error">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>

        {/* Back Button */}
        <button className="back-button" onClick={() => navigate("/")}>
          ← Back
        </button>
      </div>
    </div>
  );
};

export default UserLogin;
