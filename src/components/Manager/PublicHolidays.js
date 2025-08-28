import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { server_request, REQUEST_TYPE } from "../../axios";
import "./PublicHolidays.css";

const PublicHolidays = () => {
  const [holidays, setHolidays] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    server_request(REQUEST_TYPE.GET, "/admin/getAllHolidays")
      .then((res) => setHolidays(res.data))
      .catch((err) => console.error("Error fetching holidays:", err));
  }, []);

  return (
    <div className="holidays-container">
      <h2>Public Holidays</h2>
      {holidays.length === 0 ? (
        <p>No holidays found.</p>
      ) : (
        <ul className="holiday-list">
          {holidays.map((holiday, index) => (
            <li key={index}>
              <span className="holiday-name">{holiday.name}</span>
              <span className="holiday-date">{holiday.date}</span>
            </li>
          ))}
        </ul>
      )}

      <button
        className="back-button"
        onClick={() => navigate("/manager-dashboard")}
      >
        Back to Dashboard
      </button>
    </div>
  );
};

export default PublicHolidays;
