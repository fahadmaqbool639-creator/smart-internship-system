import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PostTask = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "", description: "", requiredSkills: "",
    duration: "", stipend: "", deadline: ""
  });
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const token = localStorage.getItem("companyToken");

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks/company/mytasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch { navigate("/company/login"); }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const skillsArray = formData.requiredSkills.split(",").map(s => s.trim());
      await axios.post('http://localhost:5000/api/tasks', {
        ...formData, requiredSkills: skillsArray, stipend: Number(formData.stipend)
      }, { headers: { Authorization: `Bearer ${token}` } });
      setSuccess("Task posted successfully!");
      setShowForm(false);
      setFormData({ title: "", description: "", requiredSkills: "", duration: "", stipend: "", deadline: "" });
      fetchTasks();
    } catch { setError("Error posting task"); }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(tasks.filter(t => t._id !== id));
    } catch { setError("Error deleting task"); }
  };

  const inputStyle = {
    width: "100%", padding: "11px 14px",
    border: "1.5px solid #e2e8f0", borderRadius: "8px",
    fontSize: "14px", outline: "none",
    boxSizing: "border-box", background: "#f8fafc", color: "#0f172a"
  };

  const labelStyle = {
    display: "block", fontSize: "11px", fontWeight: "700",
    color: "#64748b", marginBottom: "6px",
    textTransform: "uppercase", letterSpacing: "0.8px"
  };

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
            <p style={{ margin: 0, fontSize: "11px", color: "#94a3b8" }}>Company Portal</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button onClick={() => navigate("/company/profile")} style={{ padding: "8px 16px", background: "white", border: "1.5px solid #e2e8f0", borderRadius: "8px", fontSize: "13px", color: "#64748b", cursor: "pointer", fontWeight: "500" }}>
            Dashboard
          </button>
          <button onClick={() => { localStorage.removeItem("companyToken"); navigate("/company/login"); }} style={{ padding: "8px 16px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", fontSize: "13px", color: "#dc2626", cursor: "pointer", fontWeight: "600" }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1 }}>

        {/* Sidebar */}
        <div style={{ width: "220px", background: "white", borderRight: "1px solid #e2e8f0", padding: "24px 0", position: "sticky", top: "64px", height: "calc(100vh - 64px)" }}>
          <p style={{ fontSize: "10px", color: "#94a3b8", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", padding: "0 20px", marginBottom: "12px" }}>Navigation</p>
          {[
            { label: "Dashboard", icon: "▦", path: "/company/profile" },
            { label: "Post Tasks", icon: "📋", path: "/company/tasks", active: true },
            { label: "Applications", icon: "👥", path: "#" },
            { label: "Analytics", icon: "📊", path: "#" },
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

          {/* Page Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
            <div>
              <h1 style={{ fontSize: "22px", fontWeight: "700", color: "#0f172a", margin: "0 0 4px" }}>Micro-Internship Tasks</h1>
              <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>Post and manage your internship opportunities</p>
            </div>
            <button onClick={() => setShowForm(!showForm)} style={{
              padding: "11px 22px",
              background: showForm ? "white" : "linear-gradient(135deg, #0f2878, #2563eb)",
              color: showForm ? "#64748b" : "white",
              border: showForm ? "1.5px solid #e2e8f0" : "none",
              borderRadius: "10px", fontSize: "14px", fontWeight: "600",
              cursor: "pointer", boxShadow: showForm ? "none" : "0 4px 15px rgba(37,99,235,0.3)"
            }}>
              {showForm ? "✕ Cancel" : "+ Post New Task"}
            </button>
          </div>

          {/* Stats Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
            {[
              { label: "Total Tasks", value: tasks.length, color: "#eff6ff", text: "#1d4ed8" },
              { label: "Open Tasks", value: tasks.filter(t => t.status === 'open').length, color: "#f0fdf4", text: "#15803d" },
              { label: "Total Stipend", value: `PKR ${tasks.reduce((a, b) => a + (b.stipend || 0), 0).toLocaleString()}`, color: "#fef3c7", text: "#92400e" },
            ].map((s, i) => (
              <div key={i} style={{ background: "white", borderRadius: "12px", padding: "18px 22px", border: "1px solid #e2e8f0" }}>
                <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 6px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</p>
                <p style={{ fontSize: "26px", fontWeight: "700", color: "#0f172a", margin: 0 }}>{s.value}</p>
              </div>
            ))}
          </div>

          {success && <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", padding: "12px 16px", borderRadius: "10px", marginBottom: "20px", fontSize: "14px" }}>✅ {success}</div>}
          {error && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", padding: "12px 16px", borderRadius: "10px", marginBottom: "20px", fontSize: "14px" }}>⚠️ {error}</div>}

          {/* Post Form */}
          {showForm && (
            <div style={{ background: "white", borderRadius: "16px", border: "1px solid #e2e8f0", overflow: "hidden", marginBottom: "28px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <div style={{ background: "linear-gradient(135deg, #0f2878, #2563eb)", padding: "18px 24px" }}>
                <h2 style={{ color: "white", fontSize: "16px", fontWeight: "700", margin: 0 }}>📋 New Task Details</h2>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", margin: "4px 0 0" }}>Fill in the details for your micro-internship task</p>
              </div>
              <div style={{ padding: "28px" }}>
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: "16px" }}>
                    <label style={labelStyle}>Task Title *</label>
                    <input name="title" placeholder="e.g. React Frontend Developer Needed" onChange={handleChange} required style={inputStyle} />
                  </div>
                  <div style={{ marginBottom: "16px" }}>
                    <label style={labelStyle}>Task Description *</label>
                    <textarea name="description" placeholder="Describe what the intern will be working on..." onChange={handleChange} required rows={4} style={{ ...inputStyle, resize: "none" }} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                    <div>
                      <label style={labelStyle}>Required Skills</label>
                      <input name="requiredSkills" placeholder="React, Node.js, MongoDB" onChange={handleChange} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Duration *</label>
                      <input name="duration" placeholder="e.g. 4 weeks" onChange={handleChange} required style={inputStyle} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
                    <div>
                      <label style={labelStyle}>Stipend (PKR)</label>
                      <input name="stipend" type="number" placeholder="e.g. 15000" onChange={handleChange} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Application Deadline *</label>
                      <input name="deadline" type="date" onChange={handleChange} required style={inputStyle} />
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <button type="submit" disabled={loading} style={{ padding: "12px 28px", background: "linear-gradient(135deg, #0f2878, #2563eb)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 15px rgba(37,99,235,0.25)" }}>
                      {loading ? "Posting..." : "Post Task →"}
                    </button>
                    <button type="button" onClick={() => setShowForm(false)} style={{ padding: "12px 24px", background: "white", border: "1.5px solid #e2e8f0", borderRadius: "10px", fontSize: "14px", color: "#64748b", cursor: "pointer", fontWeight: "500" }}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Tasks List */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
              <h2 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", margin: 0 }}>Posted Tasks ({tasks.length})</h2>
            </div>

            {tasks.length === 0 ? (
              <div style={{ background: "white", borderRadius: "16px", border: "2px dashed #e2e8f0", padding: "60px", textAlign: "center" }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>📋</div>
                <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", margin: "0 0 8px" }}>No Tasks Posted Yet</h3>
                <p style={{ fontSize: "14px", color: "#64748b", margin: "0 0 20px" }}>Start by posting your first micro-internship task</p>
                <button onClick={() => setShowForm(true)} style={{ padding: "11px 24px", background: "linear-gradient(135deg, #0f2878, #2563eb)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
                  + Post Your First Task
                </button>
              </div>
            ) : (
              <div style={{ display: "grid", gap: "16px" }}>
                {tasks.map((task) => (
                  <div key={task._id} style={{ background: "white", borderRadius: "14px", border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                    {/* Task Header */}
                    <div style={{ padding: "20px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                          <h3 style={{ fontSize: "17px", fontWeight: "700", color: "#0f172a", margin: 0 }}>{task.title}</h3>
                          <span style={{
                            background: task.status === 'open' ? "#f0fdf4" : "#fef2f2",
                            color: task.status === 'open' ? "#15803d" : "#dc2626",
                            fontSize: "11px", padding: "3px 10px", borderRadius: "20px",
                            fontWeight: "700", border: `1px solid ${task.status === 'open' ? '#bbf7d0' : '#fecaca'}`
                          }}>
                            {task.status === 'open' ? '● OPEN' : '● CLOSED'}
                          </span>
                        </div>
                        <p style={{ fontSize: "14px", color: "#64748b", margin: 0, lineHeight: "1.6" }}>{task.description}</p>
                      </div>
                    </div>

                    {/* Task Details */}
                    <div style={{ padding: "16px 24px", background: "#fafafa", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {task.requiredSkills?.map((skill, i) => (
                          <span key={i} style={{ background: "#eff6ff", color: "#1d4ed8", fontSize: "12px", padding: "4px 12px", borderRadius: "20px", fontWeight: "600", border: "1px solid #bfdbfe" }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                      <div style={{ display: "flex", gap: "20px" }}>
                        <div style={{ textAlign: "center" }}>
                          <p style={{ fontSize: "11px", color: "#94a3b8", margin: "0 0 2px", fontWeight: "600", textTransform: "uppercase" }}>Duration</p>
                          <p style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a", margin: 0 }}>{task.duration}</p>
                        </div>
                        <div style={{ textAlign: "center" }}>
                          <p style={{ fontSize: "11px", color: "#94a3b8", margin: "0 0 2px", fontWeight: "600", textTransform: "uppercase" }}>Stipend</p>
                          <p style={{ fontSize: "14px", fontWeight: "700", color: "#15803d", margin: 0 }}>PKR {task.stipend?.toLocaleString()}</p>
                        </div>
                        <div style={{ textAlign: "center" }}>
                          <p style={{ fontSize: "11px", color: "#94a3b8", margin: "0 0 2px", fontWeight: "600", textTransform: "uppercase" }}>Deadline</p>
                          <p style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a", margin: 0 }}>{new Date(task.deadline).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>

                    {/* Task Actions */}
                    <div style={{ padding: "14px 24px", display: "flex", gap: "10px", borderTop: "1px solid #f1f5f9" }}>
                      <button onClick={() => handleDelete(task._id)} style={{ padding: "8px 18px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", fontSize: "13px", color: "#dc2626", cursor: "pointer", fontWeight: "600" }}>
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostTask;