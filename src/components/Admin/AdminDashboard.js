import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { server_request, REQUEST_TYPE } from "../../axios";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [search, setSearch] = useState({ name: "", email: "" });

  const [holidayName, setHolidayName] = useState("");
  const [holidayDate, setHolidayDate] = useState("");

  // Add Employee State
const [newEmployee, setNewEmployee] = useState({
  name: "",
  email: "",
  password: "",
  role: "",
  gender: "",
  phone: "",
  availableLeaves: 10,
});

  const navigate = useNavigate();
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  // ---------------- EMPLOYEE OPERATIONS ----------------
  const addEmployee = async () => {
  if (
    !newEmployee.name ||
    !newEmployee.email ||
    !newEmployee.password ||
    !newEmployee.role ||
    !newEmployee.phone ||
    !newEmployee.gender
  ) {
    alert("Please fill all required fields");
    return;
  }

  try {
    const response = await server_request(
      REQUEST_TYPE.POST,
      "/admin/createEmployee",
      newEmployee
    );
    console.log("✅ Employee Created:", response.data); // debug log
    setNewEmployee({
      name: "",
      email: "",
      password: "",
      role: "",
      gender: "",
      phone: "",
      availableLeaves: 10,
    });
    fetchEmployees(); // refresh
    alert("Employee added successfully ✅");
  } catch (err) {
    console.error("❌ Error adding employee:", err.response?.data || err.message);
    alert("Error adding employee ❌ " + (err.response?.data || err.message));
  }
};


  const fetchEmployees = async () => {
    try {
      const response = await server_request(
        REQUEST_TYPE.GET,
        "/admin/getAllEmployees"
      );
      setEmployees(response.data);
    } catch (err) {
      console.error("Error fetching employees", err);
    }
  };

  const deleteEmployee = async (id) => {
    try {
      await server_request(REQUEST_TYPE.DELETE, `/admin/deleteEmployee/${id}`);
      fetchEmployees();
    } catch (err) {
      alert("Error deleting employee");
    }
  };

  const searchEmployees = async () => {
    try {
      const response = await server_request(
        REQUEST_TYPE.GET,
        `/admin/searchEmployee?name=${search.name}&email=${search.email}`
      );
      setEmployees(response.data);
    } catch (err) {
      alert("Error searching employees");
    }
  };

  // ---------------- HOLIDAY OPERATIONS ----------------
  const fetchHolidays = async () => {
    try {
      const response = await server_request(
        REQUEST_TYPE.GET,
        "/admin/getAllHolidays"
      );
      setHolidays(response.data);
    } catch (err) {
      console.error("Error fetching holidays", err);
    }
  };

  const addHoliday = async () => {
    if (!holidayName || !holidayDate) {
      alert("Enter holiday name and date");
      return;
    }
    try {
      await server_request(REQUEST_TYPE.POST, "/admin/addHoliday", {
        name: holidayName,
        date: holidayDate,
      });
      setHolidayName("");
      setHolidayDate("");
      fetchHolidays();
    } catch (err) {
      alert("Error adding holiday");
    }
  };

  const deleteHoliday = async (id) => {
    try {
      await server_request(REQUEST_TYPE.DELETE, `/admin/deleteHoliday/${id}`);
      fetchHolidays();
    } catch (err) {
      alert("Error deleting holiday");
    }
  };

  // ---------------- LOGOUT ----------------
  const handleLogout = () => {
    localStorage.clear();
    navigate("/admin-login");
  };

  // ---------------- USE EFFECT ----------------
  useEffect(() => {
    fetchEmployees();
    fetchHolidays();
  }, []);

  return (
    <div className="admin-dashboard">
      <header>
        <h1>👮 Admin Dashboard</h1>
        <p>
          Welcome <b>{name}</b> ({role})
        </p>
        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </header>

      {/* EMPLOYEE SECTION */}
      <section className="employee-section">
        <h2>👤 Manage Employees</h2>

        {/* Add Employee Form */}
        <div className="employee-form">
          <input
            type="text"
            placeholder="Name"
            value={newEmployee.name}
            onChange={(e) =>
              setNewEmployee({ ...newEmployee, name: e.target.value })
            }
          />
          <input
            type="email"
            placeholder="Email"
            value={newEmployee.email}
            onChange={(e) =>
              setNewEmployee({ ...newEmployee, email: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="Password"
            value={newEmployee.password}
            onChange={(e) =>
              setNewEmployee({ ...newEmployee, password: e.target.value })
            }
          />

<select
  value={newEmployee.role}
  onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
>
  <option value="">Select Role</option>
  <option value="EMPLOYEE">Employee</option>
  <option value="MANAGER">Manager</option>
</select>

          <input
  type="text"
  placeholder="Phone"
  value={newEmployee.phone}
  onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })}
/>

<select
  value={newEmployee.gender}
  onChange={(e) => setNewEmployee({ ...newEmployee, gender: e.target.value })}
>
  <option value="">Select Gender</option>
  <option value="Male">Male</option>
  <option value="Female">Female</option>
  <option value="Other">Other</option>
</select>

          <button onClick={addEmployee}>➕ Add Employee</button>
        </div>

        {/* Search Employees */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by Name"
            value={search.name}
            onChange={(e) => setSearch({ ...search, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Search by Email"
            value={search.email}
            onChange={(e) => setSearch({ ...search, email: e.target.value })}
          />
          <button onClick={searchEmployees}>🔍 Search</button>
          <button onClick={fetchEmployees}>📋 Reset</button>
        </div>

        {/* Employee Table */}
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>Available Leaves</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.role}</td>
                <td>{emp.phone}</td>
                <td>{emp.gender}</td>
                <td>{emp.availableLeaves}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteEmployee(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* HOLIDAY SECTION */}
      <section className="holiday-section">
        <h2>📅 Manage Holidays</h2>
        <div className="holiday-form">
          <input
            type="text"
            placeholder="Holiday Name"
            value={holidayName}
            onChange={(e) => setHolidayName(e.target.value)}
          />
          <input
            type="date"
            value={holidayDate}
            onChange={(e) => setHolidayDate(e.target.value)}
          />
          <button onClick={addHoliday}>➕ Add Holiday</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Holiday Name</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {holidays.map((h) => (
              <tr key={h.id}>
                <td>{h.id}</td>
                <td>{h.name}</td>
                <td>{h.date}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteHoliday(h.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AdminDashboard;
