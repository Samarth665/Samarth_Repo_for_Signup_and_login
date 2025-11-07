import { Routes, Route, BrowserRouter } from "react-router-dom";

// Components
import ScrollToTop from "./components/ScrollToTop.jsx";

// Pages
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import EmployeeDashboard from "./pages/EmployeeDashboard.jsx";
import EmployeeHome from "./pages/employeeDashboard/EmployeeHome.jsx";
import EmployeeLeave from "./pages/employeeDashboard/EmployeeLeave.jsx";
import EmployeePolicies from "./pages/employeeDashboard/EmployeePolicies.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Employee Dashboard Layout */}
        <Route path="/employee-dashboard" element={<EmployeeDashboard />}>
          <Route index element={<EmployeeHome />} />
          <Route path="employee-leave" element={<EmployeeLeave />} />
          <Route path="employee-policies" element={<EmployeePolicies />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
