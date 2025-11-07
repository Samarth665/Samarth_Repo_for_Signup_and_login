import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// Styles
import "../assets/css/loginSignup/loginSignup.scss";

// Assets
import logo from "../assets/images/logo.webp";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(""); // 🔁 renamed from employeeId
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (email && password) {
      try {
        const response = await fetch("http://localhost:5034/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          // ✅ send "email" instead of "username"
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        });

        if (response.ok) {
          const data = await response.json();

          // ✅ Store full name from backend
          localStorage.setItem("loggedInUser", data.username);
          localStorage.setItem("role", data.role);

          alert(data.message || "Login successful");
          navigate("/employee-dashboard/");
        } else {
          alert("Invalid Email or Password");
        }
      } catch (error) {
        console.error("Error:", error);
        alert("Server error, please try again later.");
      }
    } else {
      alert("Enter Email and Password");
    }
  };

  return (
    <div id="login-container">
      <div id="login-card">
        <div id="logo">
          <img src={logo} alt="Medhjani Services" />
        </div>

        <h1 className="custom-heading">Employee Login Portal</h1>

        <form onSubmit={handleSubmit} id="login-form">
          {/* 📨 change label but keep placeholder friendly */}
          <input
            type="text"
            placeholder="Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <a href="#" id="forgot-password" className="forgot-password">
            Forgot Password?
          </a>

          <button type="submit" className="button-primary">
            Log In
          </button>

          <p>
            Don't have an account?{" "}
            <Link to="/signup" id="signup-navigation">
              Create One!
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
