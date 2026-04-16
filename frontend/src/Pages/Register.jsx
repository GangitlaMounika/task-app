import { useState } from "react";
import axios from "axios";
import "../styles/auth.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      return alert("❌ Passwords do not match");
    }

    try {
      await axios.post(
        "http://localhost:5000/api/v1/auth/register",
        { name, email, password }
      );

      alert("✅ Registered successfully");
      window.location.href = "/";
    } catch (err) {
      alert("❌ Registration failed");
    }
  };

  return (
    <div className="auth-container">
      {/* ✅ Header at the top */}
      <header className="auth-header">
        📌 Backend Developer (Intern) – Project
      </header>

      {/* ✅ Register Card */}
      <div className="auth-card">
        <h2>📝 Register</h2>

        <input
          className="input"
          type="text"
          placeholder="Enter Name"
          onChange={(e) => setName(e.target.value)}
        />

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

        <input
          className="input"
          type="password"
          placeholder="Confirm Password"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button className="button" onClick={handleRegister}>
          Register
        </button>

        <span
          className="link"
          onClick={() => (window.location.href = "/login")}
        >
          Already have an account? Login
        </span>
      </div>
    </div>
  );
}

export default Register;
