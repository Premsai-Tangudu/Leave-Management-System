import React, { useEffect, useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";
import { useNavigate } from "react-router-dom";
import "./LeavesById.css";

const LeaveHistoryById = () => {
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  const fetchLeaves = async () => {
    try {
      const res = await server_request(
        REQUEST_TYPE.GET,
        `/employee/history/${userId}`
      );
      setLeaves(res.data);
    } catch (err) {
      setMessage("Failed to fetch leave history.");
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  // ✅ Function for status badge classes
  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case "approved":
        return "status-approved";
      case "pending":
        return "status-pending";
      case "rejected":
        return "status-rejected";
      case "cancelled":
        return "status-cancelled";
      case "withdrawn":
        return "status-withdrawn";
      default:
        return "";
    }
  };

  return (
    <div className="leave-history-container">
      <h2>My Leave History</h2>
      {message && <p className="error">{message}</p>}
      <table className="leave-history-table">
        <thead>
          <tr>
            <th>Employee Id</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Applied Date</th>
          </tr>
        </thead>
        <tbody>
          {leaves.length === 0 ? (
            <tr>
              <td colSpan="6">No leave records found.</td>
            </tr>
          ) : (
            leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.employeeId}</td>
                <td>{leave.startDate}</td>
                <td>{leave.endDate}</td>
                <td>{leave.reason}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(leave.status)}`}>
                    {leave.status}
                  </span>
                </td>
                <td>{leave.appliedDate}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <button
        className="back-button"
        onClick={() => navigate("/employee-dashboard")}
      >
        ⬅ Back to Dashboard
      </button>
    </div>
  );
};

export default LeaveHistoryById;
