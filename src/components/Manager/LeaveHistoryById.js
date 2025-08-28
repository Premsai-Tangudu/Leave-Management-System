import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { server_request, REQUEST_TYPE } from "../../axios";
import "./LeaveHistoryById.css"; 

const LeaveHistoryById = () => {
  const [empId, setEmpId] = useState("");
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const fetchLeaveHistory = async () => {
    if (!empId) {
      setMessage("Please enter employee ID.");
      return;
    }

    try {
      const res = await server_request(
        REQUEST_TYPE.GET,
        `/manager/employee-leaves/${empId}`
      );
      setLeaves(res.data);
      setMessage("");
    } catch (err) {
      console.error(err);
      setMessage("Could not fetch leave history.");
    }
  };

  return (
    <div className="leave-history-email">
      <h2>Leave History by Employee ID</h2>
      <input
        type="text"
        placeholder="Enter employee ID"
        value={empId}
        onChange={(e) => setEmpId(e.target.value)}
      />
      <button onClick={fetchLeaveHistory}>Fetch History</button>

      {message && <p className="error">{message}</p>}

      {leaves.length > 0 && (
        <table className="leave-table">
          <thead>
            <tr>
              <th>Start</th>
              <th>End</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Applied Date</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.startDate}</td>
                <td>{leave.endDate}</td>
                <td>{leave.reason}</td>
                <td>{leave.status}</td>
                <td>{leave.appliedDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button className="back-button" onClick={() => navigate("/manager-dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
};

export default LeaveHistoryById;
