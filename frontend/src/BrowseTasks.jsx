import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const BrowseTasks = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
      setLoading(false);
    } catch {
      navigate("/login");
    }
  };

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase()) ||
    task.requiredSkills?.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif", color: "#64748b" }}>
      Loading tasks...
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "'Segoe UI', sans-serif", display: "flex", flexDirection: "column" }}>

      {/* Navbar */}
      <div style={{ background: "white", borderBottom: "1px solid #e2e8f0", padding: "0 32px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "36px", height: "36px", background: "linear-gradient(135deg, #0f2878, #2563eb)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 3L2 9l10 6 10-6-10-6z" fill="white"/>
              <path d="M2 17l10 6 10-6" stroke="white" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: "700", fontSize: "15px", color: "#0f172a" }}>Smart Internship</p>
            <p style={{ margin: 0, fontSize: "11px", color: "#94a3b8" }}>Student Portal</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button onClick={() => navigate("/profile")} style={{ padding: "8px 16px", background: "white", border: "1.5px solid #e2e8f0", borderRadius: "8px", fontSize: "13px", color: "#64748b", cursor: "pointer", fontWeight: "500" }}>
            My Profile
          </button>
          <button onClick={() => { localStorage.removeItem("token"); navigate("/login"); }} style={{ padding: "8px 16px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", fontSize: "13px", color: "#dc2626", cursor: "pointer", fontWeight: "600" }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1 }}>

        {/* Sidebar */}
        <div style={{ width: "220px", background: "white", borderRight: "1px solid #e2e8f0", padding: "24px 0", position: "sticky", top: "64px", height: "calc(100vh - 64px)" }}>
          <p style={{ fontSize: "10px", color: "#94a3b8", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", padding: "0 20px", marginBottom: "12px" }}>Navigation</p>
          {[
            { label: "Dashboard", icon: "▦", path: "/profile" },
            { label: "Browse Tasks", icon: "🔍", path: "/tasks", active: true },
            { label: "My Applications", icon: "📝", path: "#" },
            { label: "Certificates", icon: "🏆", path: "#" },
          ].map((item, i) => (
            <div key={i} onClick={() => item.path !== "#" && navigate(item.path)} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "10px 20px", cursor: "pointer", margin: "2px 8px",
              borderRadius: "8px", fontSize: "13px",
              background: item.active ? "linear-gradient(135deg, #0f2878, #2563eb)" : "transparent",
              color: item.active ? "white" : "#64748b",
              fontWeight: item.active ? "600" : "400"
            }}>
              <span>{item.icon}</span> {item.label}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, padding: "32px", overflowY: "auto" }}>

          {/* Header */}
          <div style={{ marginBottom: "24px" }}>
            <h1 style={{ fontSize: "22px", fontWeight: "700", color: "#0f172a", margin: "0 0 4px" }}>Browse Internships</h1>
            <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>Find the perfect micro-internship opportunity for you</p>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" }}>
            {[
              { label: "Available Tasks", value: tasks.length },
              { label: "Avg Stipend", value: tasks.length > 0 ? `PKR ${Math.round(tasks.reduce((a, b) => a + (b.stipend || 0), 0) / tasks.length).toLocaleString()}` : "PKR 0" },
              { label: "Companies Hiring", value: new Set(tasks.map(t => t.company?._id)).size },
            ].map((s, i) => (
              <div key={i} style={{ background: "white", borderRadius: "12px", padding: "18px 22px", border: "1px solid #e2e8f0" }}>
                <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 6px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</p>
                <p style={{ fontSize: "26px", fontWeight: "700", color: "#0f172a", margin: 0 }}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Search */}
          <div style={{ background: "white", borderRadius: "12px", border: "1px solid #e2e8f0", padding: "16px 20px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "18px" }}>🔍</span>
            <input
              type="text"
              placeholder="Search by title or skills (e.g. React, Node.js)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ flex: 1, border: "none", outline: "none", fontSize: "14px", color: "#0f172a", background: "transparent" }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: "16px" }}>✕</button>
            )}
          </div>

          {/* Tasks Grid */}
          {filteredTasks.length === 0 ? (
            <div style={{ background: "white", borderRadius: "16px", border: "2px dashed #e2e8f0", padding: "60px", textAlign: "center" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
              <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", margin: "0 0 8px" }}>No Tasks Found</h3>
              <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>Try searching with different keywords</p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: "16px" }}>
              {filteredTasks.map((task) => (
                <div key={task._id} style={{ background: "white", borderRadius: "14px", border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>

                  {/* Task Header */}
                  <div style={{ padding: "20px 24px", borderBottom: "1px solid #f1f5f9" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "8px" }}>
                      <div>
                        <h3 style={{ fontSize: "17px", fontWeight: "700", color: "#0f172a", margin: "0 0 6px" }}>{task.title}</h3>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <div style={{ width: "28px", height: "28px", borderRadius: "6px", background: "linear-gradient(135deg, #0f2878, #2563eb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "700", color: "white" }}>
                            {task.company?.companyName?.charAt(0)}
                          </div>
                          <span style={{ fontSize: "13px", color: "#64748b", fontWeight: "500" }}>{task.company?.companyName}</span>
                          <span style={{ fontSize: "12px", color: "#94a3b8" }}>•</span>
                          <span style={{ fontSize: "13px", color: "#94a3b8" }}>{task.company?.location}</span>
                        </div>
                      </div>
                      <span style={{ background: "#f0fdf4", color: "#15803d", fontSize: "11px", padding: "4px 12px", borderRadius: "20px", fontWeight: "700", border: "1px solid #bbf7d0", flexShrink: 0 }}>
                        ● OPEN
                      </span>
                    </div>
                    <p style={{ fontSize: "14px", color: "#64748b", margin: 0, lineHeight: "1.6" }}>{task.description}</p>
                  </div>

                  {/* Skills & Info */}
                  <div style={{ padding: "16px 24px", background: "#fafafa", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", borderBottom: "1px solid #f1f5f9" }}>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {task.requiredSkills?.map((skill, i) => (
                        <span key={i} style={{ background: "#eff6ff", color: "#1d4ed8", fontSize: "12px", padding: "4px 12px", borderRadius: "20px", fontWeight: "600", border: "1px solid #bfdbfe" }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: "20px" }}>
                      <div style={{ textAlign: "center" }}>
                        <p style={{ fontSize: "10px", color: "#94a3b8", margin: "0 0 2px", fontWeight: "700", textTransform: "uppercase" }}>Duration</p>
                        <p style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", margin: 0 }}>{task.duration}</p>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <p style={{ fontSize: "10px", color: "#94a3b8", margin: "0 0 2px", fontWeight: "700", textTransform: "uppercase" }}>Stipend</p>
                        <p style={{ fontSize: "13px", fontWeight: "700", color: "#15803d", margin: 0 }}>PKR {task.stipend?.toLocaleString()}</p>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <p style={{ fontSize: "10px", color: "#94a3b8", margin: "0 0 2px", fontWeight: "700", textTransform: "uppercase" }}>Deadline</p>
                        <p style={{ fontSize: "13px", fontWeight: "700", color: "#dc2626", margin: 0 }}>{new Date(task.deadline).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>

                  {/* Apply Button */}
                  <div style={{ padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13px", color: "#94a3b8" }}>
                      Posted by <strong style={{ color: "#64748b" }}>{task.company?.companyName}</strong> • {task.company?.industry}
                    </span>
                    <button style={{ padding: "10px 24px", background: "linear-gradient(135deg, #0f2878, #2563eb)", color: "white", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 12px rgba(37,99,235,0.25)" }}>
                      Apply Now →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrowseTasks;