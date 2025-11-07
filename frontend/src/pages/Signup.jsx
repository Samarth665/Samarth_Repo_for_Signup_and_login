import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// Styles
import "../assets/css/loginSignup/loginSignup.scss";

// Assets
import logo from "../assets/images/logo.webp";

export default function Signup() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Employee"); // default role
  const [doj, setDoj] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5034/api/auth/register",
        {
          fullName,
          email,
          password,
          role,
          doj, // new field
        }
      );

      alert(response.data.message);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div id="signup-container">
      <div id="signup-card">
        <div id="logo">
          <img src={logo} alt="Medhjani Services" />
        </div>

        <h1 className="custom-heading">Employee Sign Up Portal</h1>

        <form onSubmit={handleSubmit} id="signup-form">
          {/* Full Name */}
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Role Dropdown */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Employee">Employee</option>
          </select>

          {/* Date of Joining */}
          <input
            type="date"
            value={doj}
            onChange={(e) => setDoj(e.target.value)}
            required
          />

          <button type="submit" className="button-primary">
            Sign Up
          </button>

          <p>
            Already have an account?{" "}
            <Link to="/" id="login-navigation">
              Login!
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
