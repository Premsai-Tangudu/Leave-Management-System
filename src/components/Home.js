import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const LandingPage = () => {
  const navigate = useNavigate();

  const goToAdminLogin = () => {
    navigate("/admin-login");
  };

  const goToUserLogin = () => {
    navigate("/login"); // or "/user-login" if you have a separate route
  };

  return (
    <div className="landing-container">
      <h1 className="main-title">Leave Management System</h1>
      <div className="login-buttons">
        <button className="login-button admin" onClick={goToAdminLogin}>
          Admin Login
        </button>
        <button className="login-button user" onClick={goToUserLogin}>
          User Login
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
