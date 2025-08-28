import React, { useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";
import { useNavigate } from "react-router-dom";
import "./ApplyLeave.css";

const ApplyLeave = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  const handleApply = async () => {
    if (!startDate || !endDate || !reason) {
      setMessage("All fields are required.");
      return;
    }

    const leaveData = {
  startDate: startDate, 
  endDate: endDate,
  reason: reason,
  status: "PENDING",
  appliedDate: new Date().toISOString().split("T")[0], 
};


    try {
      await server_request(
        REQUEST_TYPE.POST,
        `/employee/apply/${userId}`,
        leaveData
      );
      setMessage("Leave applied successfully!");
      setTimeout(() => {
        navigate("/employee-dashboard");
      }, 3000);
    } catch (error) {
      console.error(error);
      setMessage("Failed to apply for leave.");
    }
  };

  return (
    <div className="apply-leave-container">
      <h2>Apply for Leave</h2>
      {message && <p className="message">{message}</p>}
      <input
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
        placeholder="Start Date"
      />
      <br /><br />
      <input
        type="date"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
        placeholder="End Date"
      />
      <br /><br />
      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Reason for leave"
      />
      <br /><br />
      <button onClick={handleApply}>Apply Leave</button>
       <button className="back-button" onClick={() => navigate("/employee-dashboard")}>
          ← Back to Dashboard
        </button>
    </div>
   
  );
};

export default ApplyLeave;
