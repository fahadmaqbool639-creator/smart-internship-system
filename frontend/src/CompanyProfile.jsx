import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CompanyProfile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");
  const [activeMenu, setActiveMenu] = useState("profile");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("companyToken");
        const res = await axios.get('http://localhost:5000/api/companies/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(res.data);
        setFormData(res.data);
      } catch {
        navigate("/company/login");
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("companyToken");
      await axios.put('http://localhost:5000/api/companies/profile', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage("Profile updated successfully!");
      setEditMode(false);
      const res = await axios.get('http://localhost:5000/api/companies/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data);
    } catch {
      setMessage("Error updating profile");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("companyToken");
    navigate("/company/login");
  };

  if (!profile) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif", color: "#64748b" }}>
      Loading...
    </div>
  );

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "▦" },
    { id: "profile", label: "Company Profile", icon: "🏢" },
    { id: "tasks", label: "Post Tasks", icon: "📋" },
    { id: "applications", label: "Applications", icon: "👥" },
    { id: "analytics", label: "Analytics", icon: "📊" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', sans-serif", display: "flex", flexDirection: "column" }}>

      {/* Top Navbar */}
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

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ textAlign: "right" }}>
            <p style={{ margin: 0, fontSize: "14px", fontWeight: "600", color: "#0f172a" }}>{profile.companyName}</p>
            <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>{profile.email}</p>
          </div>
          <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "linear-gradient(135deg, #0f2878, #2563eb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "700", color: "white" }}>
            {profile.companyName?.charAt(0).toUpperCase()}
          </div>
          <button onClick={handleLogout} style={{ padding: "8px 18px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", fontSize: "13px", color: "#dc2626", cursor: "pointer", fontWeight: "600" }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1 }}>

        {/* Sidebar */}
        <div style={{ width: "240px", background: "white", borderRight: "1px solid #e2e8f0", padding: "24px 0", position: "sticky", top: "64px", height: "calc(100vh - 64px)", overflowY: "auto" }}>
          <p style={{ fontSize: "11px", color: "#94a3b8", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", padding: "0 20px", marginBottom: "12px" }}>Main Menu</p>
          {menuItems.map((item) => (
            <div key={item.id} onClick={() => setActiveMenu(item.id)} style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "11px 20px", cursor: "pointer", margin: "2px 8px",
              borderRadius: "8px",
              background: activeMenu === item.id ? "linear-gradient(135deg, #0f2878, #2563eb)" : "transparent",
              color: activeMenu === item.id ? "white" : "#64748b",
              fontWeight: activeMenu === item.id ? "600" : "400",
              fontSize: "14px", transition: "all 0.2s"
            }}>
              <span style={{ fontSize: "16px" }}>{item.icon}</span>
              {item.label}
            </div>
          ))}

          <div style={{ borderTop: "1px solid #e2e8f0", margin: "16px 8px 0", paddingTop: "16px" }}>
            <p style={{ fontSize: "11px", color: "#94a3b8", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", padding: "0 12px", marginBottom: "8px" }}>Account</p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 20px", margin: "2px 0", borderRadius: "8px", cursor: "pointer", color: "#64748b", fontSize: "14px" }}>
              <span>⚙️</span> Settings
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, padding: "32px", overflowY: "auto" }}>

          {/* Page Header */}
          <div style={{ marginBottom: "28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <h1 style={{ fontSize: "22px", fontWeight: "700", color: "#0f172a", margin: "0 0 4px" }}>Company Profile</h1>
              <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>Manage your organization details</p>
            </div>
            <span style={{ background: "#f0fdf4", color: "#15803d", fontSize: "13px", padding: "6px 16px", borderRadius: "20px", fontWeight: "600", border: "1px solid #bbf7d0" }}>
              ✅ Verified Company
            </span>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
            {[
              { label: "Posted Tasks", value: "0", color: "#eff6ff", text: "#1d4ed8", border: "#bfdbfe" },
              { label: "Total Applications", value: "0", color: "#f0fdf4", text: "#15803d", border: "#bbf7d0" },
              { label: "Active Interns", value: "0", color: "#fef3c7", text: "#92400e", border: "#fde68a" },
            ].map((s, i) => (
              <div key={i} style={{ background: "white", borderRadius: "12px", padding: "20px 24px", border: "1px solid #e2e8f0" }}>
                <p style={{ fontSize: "13px", color: "#64748b", margin: "0 0 8px", fontWeight: "500" }}>{s.label}</p>
                <p style={{ fontSize: "32px", fontWeight: "700", color: "#0f172a", margin: 0 }}>{s.value}</p>
              </div>
            ))}
          </div>

          {message && (
            <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", padding: "12px 16px", borderRadius: "10px", marginBottom: "24px", fontSize: "14px" }}>
              ✅ {message}
            </div>
          )}

          {/* Profile Card */}
          <div style={{ background: "white", borderRadius: "16px", border: "1px solid #e2e8f0", overflow: "hidden" }}>

            {/* Blue Banner */}
            <div style={{ background: "linear-gradient(135deg, #0f2878, #2563eb)", padding: "28px 32px", display: "flex", alignItems: "center", gap: "20px" }}>
              <div style={{ width: "72px", height: "72px", borderRadius: "16px", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", fontWeight: "700", color: "white", border: "2px solid rgba(255,255,255,0.4)", flexShrink: 0 }}>
                {profile.companyName?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 style={{ color: "white", fontSize: "20px", fontWeight: "700", margin: "0 0 8px" }}>{profile.companyName}</h2>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <span style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)", fontSize: "12px", padding: "3px 10px", borderRadius: "20px" }}>{profile.industry}</span>
                  <span style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)", fontSize: "12px", padding: "3px 10px", borderRadius: "20px" }}>{profile.location}</span>
                </div>
              </div>
            </div>

            <div style={{ padding: "28px 32px" }}>
              {!editMode ? (
                <div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "24px" }}>
                    {[
                      { label: "Email Address", value: profile.email },
                      { label: "Industry", value: profile.industry },
                      { label: "Location", value: profile.location },
                      { label: "Website", value: profile.website || "—" },
                      { label: "Member Since", value: new Date(profile.createdAt).toLocaleDateString() },
                    ].map((item, i) => (
                      <div key={i} style={{ padding: "16px", background: "#f8fafc", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                        <p style={{ fontSize: "11px", color: "#94a3b8", margin: "0 0 6px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" }}>{item.label}</p>
                        <p style={{ fontSize: "14px", color: "#0f172a", margin: 0, fontWeight: "600" }}>{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div style={{ padding: "20px", background: "#f8fafc", borderRadius: "10px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
                    <p style={{ fontSize: "11px", color: "#94a3b8", margin: "0 0 8px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" }}>About Company</p>
                    <p style={{ fontSize: "15px", color: "#334155", lineHeight: "1.7", margin: 0 }}>{profile.description || "No description added yet"}</p>
                  </div>

                  <button onClick={() => setEditMode(true)} style={{ padding: "12px 28px", background: "linear-gradient(135deg, #0f2878, #2563eb)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 15px rgba(37,99,235,0.25)" }}>
                    ✏️ Edit Profile
                  </button>
                </div>
              ) : (
                <form onSubmit={handleUpdate}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                    {[
                      { label: "COMPANY NAME", name: "companyName", value: profile.companyName },
                      { label: "INDUSTRY", name: "industry", value: profile.industry },
                      { label: "WEBSITE", name: "website", value: profile.website },
                      { label: "LOCATION", name: "location", value: profile.location },
                    ].map((f, i) => (
                      <div key={i}>
                        <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#374151", marginBottom: "7px", textTransform: "uppercase", letterSpacing: "0.5px" }}>{f.label}</label>
                        <input name={f.name} defaultValue={f.value} onChange={handleChange} style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #e2e8f0", borderRadius: "10px", fontSize: "14px", outline: "none", boxSizing: "border-box", background: "#f8fafc" }} />
                      </div>
                    ))}
                  </div>
                  <div style={{ marginBottom: "24px" }}>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#374151", marginBottom: "7px", textTransform: "uppercase", letterSpacing: "0.5px" }}>DESCRIPTION</label>
                    <textarea name="description" defaultValue={profile.description} onChange={handleChange} rows={4} style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #e2e8f0", borderRadius: "10px", fontSize: "14px", outline: "none", boxSizing: "border-box", background: "#f8fafc", resize: "none" }} />
                  </div>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <button type="submit" style={{ padding: "12px 28px", background: "linear-gradient(135deg, #0f2878, #2563eb)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
                      Save Changes
                    </button>
                    <button type="button" onClick={() => setEditMode(false)} style={{ padding: "12px 28px", background: "white", border: "1.5px solid #e2e8f0", borderRadius: "10px", fontSize: "14px", fontWeight: "500", color: "#64748b", cursor: "pointer" }}>
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;