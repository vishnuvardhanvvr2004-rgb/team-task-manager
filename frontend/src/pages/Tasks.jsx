import { useEffect, useState } from "react";
import axios from "axios";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", projectId: "", assignedTo: "", dueDate: "" });
  const [error, setError] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchAll = () => {
    axios.get("http://localhost:5000/api/tasks", { headers }).then(res => setTasks(res.data));
    axios.get("http://localhost:5000/api/projects", { headers }).then(res => setProjects(res.data));
  };

  useEffect(() => { fetchAll(); }, []);

  const createTask = async () => {
    if (!form.title) return setError("Title is required");
    try {
      await axios.post("http://localhost:5000/api/tasks", form, { headers });
      setForm({ title: "", description: "", projectId: "", assignedTo: "", dueDate: "" });
      setError("");
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task");
    }
  };

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/tasks/${id}`, { status }, { headers });
    fetchAll();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, { headers });
    fetchAll();
  };

  return (
    <div style={{ padding: "40px", background: "#0f0f1a", minHeight: "90vh", color: "white" }}>
      <h2>Tasks</h2>

      {user.role === "Admin" && (
        <div style={{ background: "#1a1a2e", padding: "24px", borderRadius: "10px", maxWidth: "450px", marginBottom: "30px" }}>
          <h3 style={{ marginTop: 0 }}>Create Task</h3>
          {error && <p style={{ color: "#e74c3c" }}>{error}</p>}
          <input style={input} placeholder="Task Title" value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })} />
          <input style={{ ...input, marginTop: "10px" }} placeholder="Description" value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })} />
          <select style={{ ...input, marginTop: "10px" }} value={form.projectId}
            onChange={e => setForm({ ...form, projectId: e.target.value })}>
            <option value="">Select Project</option>
            {projects.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
          </select>
          <input style={{ ...input, marginTop: "10px" }} placeholder="Assigned To (User ID)" value={form.assignedTo}
            onChange={e => setForm({ ...form, assignedTo: e.target.value })} />
          <input style={{ ...input, marginTop: "10px" }} type="date" value={form.dueDate}
            onChange={e => setForm({ ...form, dueDate: e.target.value })} />
          <button style={{ ...btn, marginTop: "12px" }} onClick={createTask}>Create Task</button>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {tasks.length === 0 && <p style={{ color: "#aaa" }}>No tasks found.</p>}
        {tasks.map(task => (
          <div key={task._id} style={{
            background: "#1a1a2e", padding: "20px", borderRadius: "8px",
            borderLeft: `4px solid ${task.status === "Completed" ? "#2ecc71" : task.status === "In Progress" ? "#f39c12" : "#95a5a6"}`
          }}>
            <h3 style={{ margin: 0 }}>{task.title}</h3>
            <p style={{ color: "#aaa", margin: "6px 0" }}>{task.description}</p>
            <p style={{ fontSize: "13px", color: "#aaa" }}>
              Project: <strong>{task.project?.name || "N/A"}</strong> |
              Assigned: <strong>{task.assignedTo?.name || "N/A"}</strong> |
              Due: <strong>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No date"}</strong>
            </p>
            <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
              {["Pending", "In Progress", "Completed"].map(s => (
                <button key={s} onClick={() => updateStatus(task._id, s)} style={{
                  padding: "5px 12px", borderRadius: "4px", border: "none", cursor: "pointer",
                  background: task.status === s ? "#4e9af1" : "#2a2a3e", color: "white", fontSize: "13px"
                }}>{s}</button>
              ))}
              {user.role === "Admin" && (
                <button onClick={() => deleteTask(task._id)} style={{
                  padding: "5px 12px", borderRadius: "4px", border: "none",
                  cursor: "pointer", background: "#e74c3c", color: "white", fontSize: "13px"
                }}>Delete</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const input = { padding:"10px", borderRadius:"6px", border:"1px solid #333", background:"#0f0f1a", color:"white", fontSize:"14px", width:"100%", boxSizing:"border-box" };
const btn = { padding:"10px", background:"#4e9af1", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"bold", width:"100%" };