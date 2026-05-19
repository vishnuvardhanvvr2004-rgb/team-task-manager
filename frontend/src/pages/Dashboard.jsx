import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setTasks(res.data));
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "Completed").length;
  const pending = tasks.filter(t => t.status === "Pending").length;
  const inProgress = tasks.filter(t => t.status === "In Progress").length;
  const overdue = tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== "Completed").length;

  return (
    <div style={{ padding: "40px", background: "#0f0f1a", minHeight: "90vh", color: "white" }}>
      <h2>Welcome, {user.name} ({user.role})</h2>
      <div style={{ display: "flex", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
        <StatCard label="Total Tasks" value={total} color="#4e9af1" />
        <StatCard label="Completed" value={completed} color="#2ecc71" />
        <StatCard label="In Progress" value={inProgress} color="#f39c12" />
        <StatCard label="Pending" value={pending} color="#95a5a6" />
        <StatCard label="Overdue" value={overdue} color="#e74c3c" />
      </div>

      <h3 style={{ marginTop: "40px" }}>Your Tasks</h3>
      {tasks.length === 0 && <p style={{ color: "#aaa" }}>No tasks assigned.</p>}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "16px" }}>
        {tasks.map(task => (
          <div key={task._id} style={{
            background: "#1a1a2e", padding: "16px", borderRadius: "8px",
            borderLeft: `4px solid ${task.status === "Completed" ? "#2ecc71" : task.status === "In Progress" ? "#f39c12" : "#95a5a6"}`
          }}>
            <h4 style={{ margin: 0 }}>{task.title}</h4>
            <p style={{ color: "#aaa", margin: "4px 0" }}>{task.description}</p>
            <p style={{ margin: 0, fontSize: "13px" }}>
              Status: <strong>{task.status}</strong> |
              Project: <strong>{task.project?.name || "N/A"}</strong> |
              Due: <strong>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No date"}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div style={{
      background: "#1a1a2e", padding: "24px 32px", borderRadius: "10px",
      borderTop: `4px solid ${color}`, minWidth: "140px", textAlign: "center"
    }}>
      <h1 style={{ margin: 0, color }}>{value}</h1>
      <p style={{ margin: "6px 0 0", color: "#aaa" }}>{label}</p>
    </div>
  );
}