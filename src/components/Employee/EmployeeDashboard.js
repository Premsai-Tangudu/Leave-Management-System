import { Link, useNavigate } from "react-router-dom";
import "./EmployeeDashboard.css";

const EmployeeDashboard = () => {
  const name = localStorage.getItem("name");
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
      <div className="employee-dashboard">
         <h2 className="dashboard-title">📌 Employee Dashboard</h2>
        <div className="welcome-header">
          <h3>👋 Welcome, {name}</h3>
        </div>
       

        <nav className="links">
          <Link to="/apply-leave">📅 Apply Leave</Link>
          <Link to="/pending-leaves">⏳ Pending Leaves</Link>
          <Link to="/leaves-by-id">📖 Leave History</Link>
          <Link to="/pub-holidays">🎉 Public Holidays</Link>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
