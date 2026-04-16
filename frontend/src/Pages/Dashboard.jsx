import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/dashboard.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const loadTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/v1/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.log("Error loading tasks:", err);
    }
  };

  const addTask = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/v1/tasks",
        { title, description: desc },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle("");
      setDesc("");
      loadTasks();
    } catch (err) {
      console.log("Error adding task:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <>
      {/* Header */}
      <div className="header">
        <div>👋 Welcome, {user?.name || "User"}</div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Body */}
      <div className="container">
        <h2>Add Task</h2>

        <input
          className="input"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="input"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <br />

        <button className="button" onClick={addTask}>
          Add Task
        </button>

        <h2 style={{ marginTop: "30px" }}>Your Tasks</h2>

        {tasks.map((t, i) => (
          <div key={i} className="task-card">
            <h3>{t.title}</h3>
            <p>{t.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Dashboard;