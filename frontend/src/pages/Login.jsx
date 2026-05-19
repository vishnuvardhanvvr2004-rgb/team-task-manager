import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={title}>Login</h2>
        {error && <p style={errorStyle}>{error}</p>}
        <input style={input} placeholder="Email" value={email}
          onChange={e => setEmail(e.target.value)} />
        <input style={input} placeholder="Password" type="password" value={password}
          onChange={e => setPassword(e.target.value)} />
        <button style={btn} onClick={handleLogin}>Login</button>
        <p style={{ marginTop: "12px", color: "#aaa" }}>
          No account? <Link to="/signup" style={{ color: "#4e9af1" }}>Signup</Link>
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