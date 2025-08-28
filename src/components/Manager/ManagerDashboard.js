import { Link, useNavigate } from "react-router-dom";
import "./ManagerDashboard.css";

const ManagerDashboard = () => {
  const name = localStorage.getItem("name") || "Manager";
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="page-container">
      {/* Big Title Outside the Box */}
      <h1 className="main-title">🗂️ Leave Management System</h1>

      {/* Dashboard Box */}
      <div className="manager-dashboard-box">
        <h2 className="dashboard-title">📌 Manager Dashboard</h2>

        <div className="welcome-header">
          <h3>👋 Welcome, {name}</h3>
        </div>

        <nav className="links">
          <Link to="/view-all-employees">👨‍💼 View Employees</Link>
          <Link to="/leave-requests">📩 Leave Requests</Link>
          <Link to="/leave-history">📜 Leave History</Link>
          <Link to="/public-holidays">📅 Public Holidays</Link>
          <Link to="/leaves-history-by-id">🆔 Get Leaves By ID</Link>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default ManagerDashboard;
