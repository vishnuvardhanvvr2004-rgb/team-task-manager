import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Member" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/signup", form);
      setSuccess("Signup successful! Redirecting...");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={title}>Signup</h2>
        {error && <p style={errorStyle}>{error}</p>}
        {success && <p style={{ color: "#2ecc71", fontSize:"13px" }}>{success}</p>}
        <input style={input} placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />
        <input style={input} placeholder="Email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input style={input} placeholder="Password" type="password" value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <select style={input} value={form.role}
          onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="Member">Member</option>
          <option value="Admin">Admin</option>
        </select>
        <button style={btn} onClick={handleSignup}>Create Account</button>
        <p style={{ marginTop: "12px", color: "#aaa" }}>
          Already have account? <Link to="/" style={{ color: "#4e9af1" }}>Login</Link>
        </p>
      </div>
    </div>
  );
}

const container = { display:"flex", justifyContent:"center", alignItems:"center", height:"90vh", background:"#0f0f1a" };
const card = { background:"#1a1a2e", padding:"40px", borderRadius:"10px", width:"320px", display:"flex", flexDirection:"column", gap:"12px" };
const title = { color:"white", textAlign:"center", marginBottom:"8px" };
const input = { padding:"10px", borderRadius:"6px", border:"1px solid #333", background:"#0f0f1a", color:"white", fontSize:"14px" };
const btn = { padding:"10px", background:"#4e9af1", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"bold" };
const errorStyle = { color:"#e74c3c", fontSize:"13px" };