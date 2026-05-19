import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <nav style={{
        padding: "12px 24px",
        background: "#1a1a2e",
        display: "flex",
        gap: "20px",
        alignItems: "center"
      }}>
        {!token ? (
          <>
            <Link to="/" style={linkStyle}>Login</Link>
            <Link to="/signup" style={linkStyle}>Signup</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
            <Link to="/projects" style={linkStyle}>Projects</Link>
            <Link to="/tasks" style={linkStyle}>Tasks</Link>
            <button onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.location.href = "/";
            }} style={{
              marginLeft: "auto",
              background: "#e74c3c",
              color: "white",
              border: "none",
              padding: "6px 14px",
              borderRadius: "4px",
              cursor: "pointer"
            }}>Logout</button>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/" />} />
        <Route path="/projects" element={token ? <Projects /> : <Navigate to="/" />} />
        <Route path="/tasks" element={token ? <Tasks /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "15px"
};

export default App;