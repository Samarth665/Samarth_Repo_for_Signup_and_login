import { Outlet } from "react-router-dom";

// Styles
import Navbar from "../components/Navbar.jsx";

export default function EmployeeDashboard() {
  const menuItems = [
    { label: "Dashboard", path: "" },
    { label: "Leave", path: "employee-leave" },
    { label: "Timesheet", path: "employee-timesheet" },
    { label: "Projects", path: "employee-projects" },
    { label: "Policies", path: "employee-policies" },
  ];

  return (
    <>
      <Navbar basePath="/employee-dashboard" menuItems={menuItems} />

      <div className="main-container">
        <Outlet />
      </div>
    </>
  );
}
