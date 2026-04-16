import { useState } from "react";
import axios from "axios";
import "../styles/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch (err) {
      alert("❌ Login failed");
    }
  };

  return (
    <div className="auth-container">
      {/* ✅ Header at the very top */}
      <header className="auth-header">
        📌 Backend Developer (Intern) – Project
      </header>

      {/* ✅ Centered Login Card */}
      <div className="auth-card">
        <h2>🔐 Login</h2>

        <input
          className="input"
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="button" onClick={handleLogin}>
          Login
        </button>

        <span
          className="link"
          onClick={() => (window.location.href = "/register")}
        >
          Don't have an account? Register
        </span>
      </div>
    </div>
  );
}

export default Login;
