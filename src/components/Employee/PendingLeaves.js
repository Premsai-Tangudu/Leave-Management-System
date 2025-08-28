import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { server_request, REQUEST_TYPE } from "../../axios";
import "./PendingLeaves.css";

const PendingLeaves = () => {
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
    } catch {
      setMessage("Error fetching leaves.");
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleWithdraw = async (leaveId) => {
    try {
      await server_request(REQUEST_TYPE.PUT, `/employee/withdraw/${leaveId}`);
      setMessage("Leave withdrawn successfully.");
      fetchLeaves();
    } catch {
      setMessage("Unable to withdraw leave.");
    }
  };

  const handleCancel = async (leaveId) => {
    try {
      await server_request(REQUEST_TYPE.PUT, `/employee/cancel/${leaveId}`);
      setMessage("Leave cancelled successfully.");
      fetchLeaves();
    } catch {
      setMessage("Unable to cancel leave.");
    }
  };

  return (
    <div className="pending-leaves">
      <h2>My Pending Leaves</h2>
      {message && <p className="msg">{message}</p>}
      <table className="leave-table">
        <thead>
          <tr>
         
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
           
              <td>{leave.startDate}</td>
              <td>{leave.endDate}</td>
              <td>{leave.reason}</td>
              <td>{leave.status}</td>
              <td>
                {leave.status === "PENDING" ? (
                  <button onClick={() => handleWithdraw(leave.id)}>Withdraw</button>
                ) : leave.status === "APPROVED" || leave.status === "REJECTED" ? (
                  <button onClick={() => handleCancel(leave.id)}>Cancel</button>
                ) : (
                  "-"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button className="back-button" onClick={() => navigate("/employee-dashboard")}>
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default PendingLeaves;
