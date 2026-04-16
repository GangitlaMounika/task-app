import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";  // <-- import this

function Home() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();  // <-- hook for navigation

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>📌 Backend Developer (Intern) – Project</h1>
        <div style={styles.navButtons}>
          {/* ✅ Navigate to Login page */}
          <button style={styles.loginButton} onClick={() => navigate("/login")}>
            Login
          </button>
          {/* ✅ Navigate to Register page */}
          <button style={styles.registerButton} onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      </header>

      <main style={styles.card}>
        <h2>🏠 Home Page</h2>
        {user ? (
          <>
            <h3>Welcome 👋</h3>
            <p><b>Name:</b> {user?.name}</p>
            <p><b>Email:</b> {user?.email}</p>
          </>
        ) : (
          <>
            <h3>Welcome Guest 👋</h3>
            <p>Please login to access your dashboard</p>
          </>
        )}
      </main>
    </div>
  );
}


const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#74c7d2", // ✅ light blue background
    display: "flex",
    flexDirection: "column",
    color: "black", // ✅ default text color black
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#7f94bc", // ✅ light gray header
    color: "black", // ✅ header text black
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
  },
  title: {
    fontSize: "25px",
    fontWeight: "600",
  },
  navButtons: {
    display: "flex",
    gap: "10px",
  },
  loginButton: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#d1d5db", // ✅ light gray
    color: "black", // ✅ visible text
    fontWeight: "500",
  },
  registerButton: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#2563eb", // ✅ blue
    color: "white", // ✅ visible text
    fontWeight: "500",
  },
  card: {
    margin: "auto",
    padding: "40px",
    borderRadius: "12px",
    backgroundColor: "white",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    textAlign: "center",
    minWidth: "350px",
    color: "black", // ✅ card text black
  },
};

export default Home;
