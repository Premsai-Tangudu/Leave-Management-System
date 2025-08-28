import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import AdminLogin from "./components/Admin/AdminLogin";
import UserLogin from "./components/UserLogin";
import EmployeeDashboard from "./components/Employee/EmployeeDashboard";
import ManagerDashboard from "./components/Manager/ManagerDashboard";
import ApplyLeave from "./components/Employee/ApplyLeave";
import LeaveRequests from "./components/Manager/LeaveRequests";
import PendingLeaves from "./components/Employee/PendingLeaves";
import LeaveHistory from "./components/Manager/LeaveHistory";
import AllEmployees from "./components/Manager/ViewEmployee";
import PublicHolidays from "./components/Manager/PublicHolidays";
import PubHolidays from "./components/Employee/PubHolidays";
import LeaveHistoryById from "./components/Manager/LeaveHistoryById";
import LeavesById from "./components/Employee/LeavesById";
import AdminDashboard from "./components/Admin/AdminDashboard"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/employee-dashboard" element={<EmployeeDashboard/>}/>
        <Route path="/manager-dashboard" element={<ManagerDashboard />} />
        <Route path="/apply-leave" element={<ApplyLeave/>} />
        <Route path="/leave-requests" element={<LeaveRequests/>} />
        <Route path="/pub-holidays" element={<PubHolidays />} />
        <Route path="/public-holidays" element={<PublicHolidays />} />
        <Route path="/pending-leaves" element={<PendingLeaves/>} />
        <Route path="/leave-history" element={<LeaveHistory/>} />
        <Route path="/view-all-employees" element={<AllEmployees/>} />
        <Route path="/leaves-by-id" element={<LeavesById/>} />
        <Route path="/leaves-history-by-id" element={<LeaveHistoryById/>} />
        <Route path="/admin-dashboard" element={<AdminDashboard/>} />


      </Routes>
    </Router>
  );
}

export default App;

