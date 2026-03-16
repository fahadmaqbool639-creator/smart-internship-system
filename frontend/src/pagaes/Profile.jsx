import { useState, useEffect } from "react";
import { getStudentProfile, updateStudentProfile } from "../services/api";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getStudentProfile();
        setProfile(res.data);
        setFormData(res.data);
      } catch {
        navigate("/login");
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
      const skillsArray = typeof formData.skills === "string"
        ? formData.skills.split(",").map((s) => s.trim())
        : formData.skills;
      await updateStudentProfile({ ...formData, skills: skillsArray });
      setMessage("Profile updated successfully!");
      setEditMode(false);
      const res = await getStudentProfile();
      setProfile(res.data);
    } catch {
      setMessage("Error updating profile");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!profile) return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif", color: "#64748b" }}>Loading...</div>;

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4ff", fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Navbar */}
      <div style={{ background: "white", borderBottom: "1px solid #e2e8f0", padding: "14px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "36px", height: "36px", background: "linear-gradient(135deg, #0f2878, #2563eb)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 3L2 9l10 6 10-6-10-6z" fill="white"/>
              <path d="M2 17l10 6 10-6" stroke="white" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <span style={{ fontWeight: "700", fontSize: "16px", color: "#0f172a" }}>Smart Internship</span>
        </div>
        <button onClick={handleLogout} style={{ padding: "8px 20px", background: "white", border: "1.5px solid #e2e8f0", borderRadius: "8px", fontSize: "14px", color: "#64748b", cursor: "pointer", fontWeight: "500" }}>
          Logout
        </button>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#0f172a", margin: "0 0 6px" }}>My Profile</h1>
          <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>Manage your student profile</p>
        </div>

        {message && (
          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", padding: "12px 16px", borderRadius: "10px", marginBottom: "24px", fontSize: "14px" }}>
            ✅ {message}
          </div>
        )}

        {/* Profile Card */}
        <div style={{ background: "white", borderRadius: "16px", border: "1px solid #e2e8f0", overflow: "hidden", marginBottom: "24px" }}>
          {/* Blue Header */}
          <div style={{ background: "linear-gradient(135deg, #0f2878, #2563eb)", padding: "32px", display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{ width: "70px", height: "70px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", fontWeight: "700", color: "white", border: "3px solid rgba(255,255,255,0.3)" }}>
              {profile.fullName?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ color: "white", fontSize: "22px", fontWeight: "700", margin: "0 0 6px" }}>{profile.fullName}</h2>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px", margin: 0 }}>{profile.degree} — {profile.university}</p>
            </div>
            <div style={{ marginLeft: "auto" }}>
              <span style={{ background: "rgba(255,255,255,0.2)", color: "white", fontSize: "12px", padding: "6px 14px", borderRadius: "20px", fontWeight: "600", border: "1px solid rgba(255,255,255,0.3)" }}>Student</span>
            </div>
          </div>

          {/* Details */}
          <div style={{ padding: "28px" }}>
            {!editMode ? (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
                  {[
                    { label: "Email", value: profile.email },
                    { label: "University", value: profile.university },
                    { label: "Degree", value: profile.degree },
                    { label: "Member Since", value: new Date(profile.createdAt).toLocaleDateString() },
                  ].map((item, i) => (
                    <div key={i} style={{ padding: "16px", background: "#f8fafc", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                      <p style={{ fontSize: "12px", color: "#94a3b8", margin: "0 0 6px", fontWeight: "600", textTransform: "uppercase" }}>{item.label}</p>
                      <p style={{ fontSize: "15px", color: "#0f172a", margin: 0, fontWeight: "500" }}>{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Skills */}
                <div style={{ marginBottom: "20px" }}>
                  <p style={{ fontSize: "13px", color: "#94a3b8", fontWeight: "600", textTransform: "uppercase", marginBottom: "12px" }}>Skills</p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {profile.skills?.map((skill, i) => (
                      <span key={i} style={{ background: "#eff6ff", color: "#1d4ed8", fontSize: "13px", padding: "6px 14px", borderRadius: "20px", fontWeight: "500", border: "1px solid #bfdbfe" }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bio */}
                <div style={{ marginBottom: "28px" }}>
                  <p style={{ fontSize: "13px", color: "#94a3b8", fontWeight: "600", textTransform: "uppercase", marginBottom: "8px" }}>Bio</p>
                  <p style={{ fontSize: "15px", color: "#334155", lineHeight: "1.7", margin: 0 }}>{profile.bio || "No bio added yet"}</p>
                </div>

                <button onClick={() => setEditMode(true)} style={{ padding: "12px 28px", background: "linear-gradient(135deg, #0f2878, #2563eb)", color: "white", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 15px rgba(37,99,235,0.3)" }}>
                  Edit Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleUpdate}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  {[
                    { label: "FULL NAME", name: "fullName", value: profile.fullName },
                    { label: "UNIVERSITY", name: "university", value: profile.university },
                    { label: "DEGREE", name: "degree", value: profile.degree },
                    { label: "SKILLS", name: "skills", value: profile.skills?.join(", ") },
                  ].map((f, i) => (
                    <div key={i}>
                      <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "7px" }}>{f.label}</label>
                      <input name={f.name} defaultValue={f.value} onChange={handleChange} style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #e2e8f0", borderRadius: "10px", fontSize: "14px", outline: "none", boxSizing: "border-box", background: "#f8fafc" }} />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: "24px" }}>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "7px" }}>BIO</label>
                  <textarea name="bio" defaultValue={profile.bio} onChange={handleChange} rows={3} style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #e2e8f0", borderRadius: "10px", fontSize: "14px", outline: "none", boxSizing: "border-box", background: "#f8fafc", resize: "none" }} />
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
  );
};

export default Profile;