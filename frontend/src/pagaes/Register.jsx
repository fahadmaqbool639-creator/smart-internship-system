import { useState } from "react";
import { registerStudent } from "../services/api";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "", email: "", password: "",
    university: "", degree: "", skills: "", bio: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const skillsArray = formData.skills.split(",").map((s) => s.trim());
      const res = await registerStudent({ ...formData, skills: skillsArray });
      localStorage.setItem("token", res.data.token);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%", padding: "12px 16px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px", fontSize: "14px",
    outline: "none", boxSizing: "border-box",
    background: "#f8fafc", color: "#0f172a"
  };

  const labelStyle = {
    display: "block", fontSize: "13px",
    fontWeight: "600", color: "#374151", marginBottom: "7px"
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex",
      fontFamily: "'Segoe UI', sans-serif",
      background: "#f0f4ff"
    }}>
      {/* Left Panel */}
      <div style={{
        width: "380px",
        background: "linear-gradient(160deg, #0f2878 0%, #1a4db5 50%, #2563eb 100%)",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "60px 40px", position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: "-80px", left: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", bottom: "-100px", right: "-60px", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

        <div style={{
          width: "65px", height: "65px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "18px",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "28px",
          border: "1px solid rgba(255,255,255,0.2)"
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M12 3L2 9l10 6 10-6-10-6z" fill="white"/>
            <path d="M2 17l10 6 10-6" stroke="white" strokeWidth="2" fill="none"/>
          </svg>
        </div>

        <h1 style={{ color: "white", fontSize: "26px", fontWeight: "700", margin: "0 0 12px", textAlign: "center" }}>
          Join Smart AI<br/>Internship System
        </h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textAlign: "center", lineHeight: "1.7" }}>
          Create your student profile and start your journey towards professional growth
        </p>

        <div style={{ marginTop: "40px", width: "100%" }}>
          {[
            { step: "01", text: "Create Profile" },
            { step: "02", text: "Get AI Matched" },
            { step: "03", text: "Complete Tasks" },
            { step: "04", text: "Earn Certificate" },
          ].map((s, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "14px",
              marginBottom: "14px"
            }}>
              <div style={{
                width: "32px", height: "32px",
                background: "rgba(255,255,255,0.15)",
                borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "12px", fontWeight: "700", color: "white",
                border: "1px solid rgba(255,255,255,0.2)",
                flexShrink: 0
              }}>{s.step}</div>
              <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "14px" }}>{s.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{
        flex: 1, display: "flex",
        alignItems: "center", justifyContent: "center",
        padding: "40px 60px", background: "white", overflowY: "auto"
      }}>
        <div style={{ width: "100%", maxWidth: "520px" }}>
          <div style={{ marginBottom: "32px" }}>
            <h2 style={{ fontSize: "26px", fontWeight: "700", color: "#0f172a", margin: "0 0 8px" }}>
              Create Account
            </h2>
            <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>
              Fill in your details to get started
            </p>
          </div>

          {error && (
            <div style={{
              background: "#fef2f2", border: "1px solid #fecaca",
              color: "#dc2626", padding: "12px 16px",
              borderRadius: "10px", marginBottom: "20px", fontSize: "14px"
            }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Row 1 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <div>
                <label style={labelStyle}>FULL NAME</label>
                <input name="fullName" placeholder="Fahad Maqbool" onChange={handleChange} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>EMAIL ADDRESS</label>
                <input name="email" type="email" placeholder="you@example.com" onChange={handleChange} required style={inputStyle} />
              </div>
            </div>

            {/* Row 2 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <div>
                <label style={labelStyle}>PASSWORD</label>
                <input name="password" type="password" placeholder="Min 6 characters" onChange={handleChange} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>UNIVERSITY</label>
                <input name="university" placeholder="SZABIST Islamabad" onChange={handleChange} required style={inputStyle} />
              </div>
            </div>

            {/* Row 3 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <div>
                <label style={labelStyle}>DEGREE</label>
                <input name="degree" placeholder="BSSE" onChange={handleChange} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>SKILLS</label>
                <input name="skills" placeholder="React, Node.js, MongoDB" onChange={handleChange} style={inputStyle} />
              </div>
            </div>

            {/* Bio */}
            <div style={{ marginBottom: "28px" }}>
              <label style={labelStyle}>BIO</label>
              <textarea
                name="bio" placeholder="Tell us about yourself..."
                onChange={handleChange} rows={3}
                style={{ ...inputStyle, resize: "none" }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%", padding: "14px",
                background: loading ? "#93c5fd" : "linear-gradient(135deg, #0f2878, #2563eb)",
                color: "white", border: "none",
                borderRadius: "10px", fontSize: "15px",
                fontWeight: "600", cursor: loading ? "not-allowed" : "pointer",
                boxShadow: "0 4px 20px rgba(37,99,235,0.35)"
              }}
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <p style={{ fontSize: "14px", color: "#64748b" }}>
              Already have an account?{" "}
              <a href="/login" style={{ color: "#2563eb", fontWeight: "600", textDecoration: "none" }}>
                Sign In
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;