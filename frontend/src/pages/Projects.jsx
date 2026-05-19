import { useEffect, useState } from "react";
import axios from "axios";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  const fetchProjects = () => {
    axios.get("http://localhost:5000/api/projects", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setProjects(res.data));
  };

  useEffect(() => { fetchProjects(); }, []);

  const createProject = async () => {
    if (!name) return setError("Project name is required");
    try {
      await axios.post("http://localhost:5000/api/projects",
        { name, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setName(""); setDescription(""); setError("");
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create project");
    }
  };

  const deleteProject = async (id) => {
    await axios.delete(`http://localhost:5000/api/projects/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchProjects();
  };

  return (
    <div style={{ padding: "40px", background: "#0f0f1a", minHeight: "90vh", color: "white" }}>
      <h2>Projects</h2>

      {user.role === "Admin" && (
        <div style={{ background: "#1a1a2e", padding: "24px", borderRadius: "10px", maxWidth: "400px", marginBottom: "30px" }}>
          <h3 style={{ marginTop: 0 }}>Create Project</h3>
          {error && <p style={{ color: "#e74c3c" }}>{error}</p>}
          <input style={input} placeholder="Project Name" value={name}
            onChange={e => setName(e.target.value)} />
          <input style={{ ...input, marginTop: "10px" }} placeholder="Description" value={description}
            onChange={e => setDescription(e.target.value)} />
          <button style={{ ...btn, marginTop: "12px" }} onClick={createProject}>Create Project</button>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {projects.length === 0 && <p style={{ color: "#aaa" }}>No projects yet.</p>}
        {projects.map(p => (
          <div key={p._id} style={{
            background: "#1a1a2e", padding: "20px", borderRadius: "8px",
            borderLeft: "4px solid #4e9af1"
          }}>
            <h3 style={{ margin: 0 }}>{p.name}</h3>
            <p style={{ color: "#aaa", margin: "6px 0" }}>{p.description}</p>
            <p style={{ fontSize: "13px", color: "#aaa" }}>
              Members: {p.members?.map(m => m.name).join(", ") || "None"}
            </p>
            {user.role === "Admin" && (
              <button onClick={() => deleteProject(p._id)} style={{
                background: "#e74c3c", color: "white", border: "none",
                padding: "6px 12px", borderRadius: "4px", cursor: "pointer", marginTop: "8px"
              }}>Delete</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const input = { padding:"10px", borderRadius:"6px", border:"1px solid #333", background:"#0f0f1a", color:"white", fontSize:"14px", width:"100%", boxSizing:"border-box" };
const btn = { padding:"10px", background:"#4e9af1", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"bold", width:"100%" };