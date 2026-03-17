import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CompanyRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: "", email: "", password: "",
    industry: "", description: "", website: "", location: ""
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
      const res = await axios.post('http://localhost:5000/api/companies/register', formData);
      localStorage.setItem("companyToken", res.data.token);
      navigate("/company/profile");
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
      fontFamily: "'Segoe UI', sans-serif", background: "#f0f4ff"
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
            <rect x="2" y="7" width="20" height="14" rx="2" stroke="white" strokeWidth="2"/>
            <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" stroke="white" strokeWidth="2"/>
          </svg>
        </div>

        <h1 style={{ color: "white", fontSize: "26px", fontWeight: "700", margin: "0 0 12px", textAlign: "center" }}>
          Register Your Company
        </h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textAlign: "center", lineHeight: "1.7" }}>
          Post micro-internship tasks and find the best talent for your organization
        </p>

        <div style={{ marginTop: "40px", width: "100%" }}>
          {[
            { step: "01", text: "Create Company Profile" },
            { step: "02", text: "Post Micro Tasks" },
            { step: "03", text: "AI Candidate Matching" },
            { step: "04", text: "Hire Best Talent" },
          ].map((s, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "14px", marginBottom: "14px"
            }}>
              <div style={{
                width: "32px", height: "32px",
                background: "rgba(255,255,255,0.15)",
                borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "12px", fontWeight: "700", color: "white",
                border: "1px solid rgba(255,255,255,0.2)", flexShrink: 0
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
              Company Registration
            </h2>
            <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>
              Fill in your company details to get started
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
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <div>
                <label style={labelStyle}>COMPANY NAME</label>
                <input name="companyName" placeholder="TechCorp Pakistan" onChange={handleChange} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>EMAIL ADDRESS</label>
                <input name="email" type="email" placeholder="company@example.com" onChange={handleChange} required style={inputStyle} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <div>
                <label style={labelStyle}>PASSWORD</label>
                <input name="password" type="password" placeholder="Min 6 characters" onChange={handleChange} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>INDUSTRY</label>
                <input name="industry" placeholder="Information Technology" onChange={handleChange} required style={inputStyle} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <div>
                <label style={labelStyle}>WEBSITE</label>
                <input name="website" placeholder="https://company.com" onChange={handleChange} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>LOCATION</label>
                <input name="location" placeholder="Islamabad, Pakistan" onChange={handleChange} style={inputStyle} />
              </div>
            </div>

            <div style={{ marginBottom: "28px" }}>
              <label style={labelStyle}>DESCRIPTION</label>
              <textarea name="description" placeholder="Tell us about your company..." onChange={handleChange} rows={3}
                style={{ ...inputStyle, resize: "none" }} />
            </div>

            <button type="submit" disabled={loading} style={{
              width: "100%", padding: "14px",
              background: loading ? "#93c5fd" : "linear-gradient(135deg, #0f2878, #2563eb)",
              color: "white", border: "none", borderRadius: "10px",
              fontSize: "15px", fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 4px 20px rgba(37,99,235,0.35)"
            }}>
              {loading ? "Creating Account..." : "Register Company →"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <p style={{ fontSize: "14px", color: "#64748b" }}>
              Already have an account?{" "}
              <a href="/company/login" style={{ color: "#2563eb", fontWeight: "600", textDecoration: "none" }}>
                Sign In
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyRegister;