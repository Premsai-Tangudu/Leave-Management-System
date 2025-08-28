import React, { useEffect, useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";
import { useNavigate } from "react-router-dom";
import "./ViewEmployee.css";

const ViewEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    server_request(REQUEST_TYPE.GET, "/manager/employees")
      .then(res => {
        const filtered = res.data.filter(emp => emp.role === "EMPLOYEE");
        setEmployees(filtered);
      })
      .catch(err => console.error("Error fetching employees:", err));
  }, []);

  return (
    <div className="view-employees">
      <h2>All Employees</h2>
      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Available Leaves</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.role}</td>
                <td>{emp.availableLeaves}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button
        className="back-button"
        onClick={() => navigate("/manager-dashboard")}
        style={{ marginTop: "20px" }}
      >
        Back to Dashboard
      </button>
    </div>
  );
};

export default ViewEmployees;
