import React, { useEffect, useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";
import { useNavigate } from "react-router-dom";
import "./LeaveRequests.css";

const LeaveRequests = () => {
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const fetchLeaves = async () => {
    try {
      const res = await server_request(
        REQUEST_TYPE.GET,
        "/manager/pending-leaves"
      );
      setLeaves(res.data);
    } catch (err) {
      setMessage("Error fetching leaves.");
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleAction = async (leaveId, action) => {
    try {
      await server_request(
        REQUEST_TYPE.POST,
        `/manager/updateStatus/${leaveId}/${action}`
      );
      setMessage(`Leave ${action.toLowerCase()} successfully.`);
      fetchLeaves();
    } catch (err) {
      setMessage("Failed to update leave status.");
    }
  };

  return (
    <div className="leave-requests">
      <h2>Leave Requests</h2>
      {message && <p className="status-msg">{message}</p>}
      {leaves.length === 0 ? (
        <p className="no-data">No pending leave requests.</p>
      ) : (
        <table className="leave-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.employeeId}</td>
                <td>{leave.startDate}</td>
                <td>{leave.endDate}</td>
                <td>{leave.reason}</td>
                <td>{leave.status}</td>
                <td>
                  <button
                    className="approve-btn"
                    onClick={() => handleAction(leave.id, "APPROVED")}
                  >
                    Approve
                  </button>
                  <button
                    className="reject-btn"
                    onClick={() => handleAction(leave.id, "REJECTED")}
                  >
                    Reject
                  </button>
                </td>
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

export default LeaveRequests;
