import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { server_request, REQUEST_TYPE } from "../../axios";

const LeaveHistory = () => {
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setMessage("User not logged in.");
      return;
    }

    server_request(REQUEST_TYPE.GET, `/manager/all-leaves`)
      .then((res) => setLeaves(res.data))
      .catch(() => setMessage("Failed to fetch leave history."));
  }, []);

  const handleBack = () => {
    navigate("/manager-dashboard"); 
  };

  return (
    <div className="leave-history-container">
      <h2>Leave History</h2>
      {message && <p className="error">{message}</p>}
      {leaves.length === 0 ? (
        <p>No leave records found.</p>
      ) : (
        <table className="leave-table">
          <thead>
            <tr>
              <th>Id</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Applied Date</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.employeeId}</td>
                <td>{leave.startDate}</td>
                <td>{leave.endDate}</td>
                <td>{leave.reason}</td>
                <td className={leave.status.toLowerCase()}>{leave.status}</td>
                <td>{leave.appliedDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button className="back-button" onClick={handleBack}>
        Back to Dashboard
      </button>
    </div>
  );
};

export default LeaveHistory;
