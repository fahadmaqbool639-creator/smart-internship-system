import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CompanyLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/companies/login', { email, password });
      localStorage.setItem("companyToken", res.data.token);
      navigate("/company/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex",
      fontFamily: "'Segoe UI', sans-serif", background: "#f0f4ff"
    }}>
      {/* Left Panel */}
      <div style={{
        flex: 1,
        background: "linear-gradient(160deg, #0f2878 0%, #1a4db5 50%, #2563eb 100%)",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "60px", position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: "-80px", left: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", bottom: "-100px", right: "-60px", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

        <div style={{
          width: "70px", height: "70px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "20px",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "30px",
          border: "1px solid rgba(255,255,255,0.2)"
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="7" width="20" height="14" rx="2" stroke="white" strokeWidth="2"/>
            <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" stroke="white" strokeWidth="2"/>
          </svg>
        </div>

        <h1 style={{ color: "white", fontSize: "32px", fontWeight: "700", margin: "0 0 12px", textAlign: "center" }}>
          Smart AI Micro<br/>Internship System
        </h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "15px", textAlign: "center", lineHeight: "1.7", maxWidth: "320px" }}>
          Find the best talent for your organization through AI-powered micro-internships
        </p>

        <div style={{ marginTop: "50px", width: "100%", maxWidth: "320px" }}>
          {[
            { icon: "🤖", text: "AI-Powered Candidate Matching" },
            { icon: "📊", text: "Performance Analytics" },
            { icon: "✅", text: "Verified Student Profiles" },
          ].map((f, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "14px",
              padding: "12px 16px", marginBottom: "10px",
              background: "rgba(255,255,255,0.08)",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.1)"
            }}>
              <span style={{ fontSize: "20px" }}>{f.icon}</span>
              <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "14px", fontWeight: "500" }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{
        width: "480px", display: "flex",
        alignItems: "center", justifyContent: "center",
        padding: "60px 50px", background: "white"
      }}>
        <div style={{ width: "100%" }}>
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "28px", fontWeight: "700", color: "#0f172a", margin: "0 0 8px" }}>
              Company Login
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b", margin: 0 }}>
              Sign in to your company account
            </p>
          </div>

          {error && (
            <div style={{
              background: "#fef2f2", border: "1px solid #fecaca",
              color: "#dc2626", padding: "12px 16px",
              borderRadius: "10px", marginBottom: "20px",
              fontSize: "14px"
            }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px" }}>
                EMAIL ADDRESS
              </label>
              <input
                type="email" placeholder="company@example.com"
                value={email} onChange={(e) => setEmail(e.target.value)} required
                style={{
                  width: "100%", padding: "13px 16px",
                  border: "1.5px solid #e2e8f0", borderRadius: "10px",
                  fontSize: "15px", outline: "none", boxSizing: "border-box",
                  background: "#f8fafc", color: "#0f172a"
                }}
              />
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px" }}>
                PASSWORD
              </label>
              <input
                type="password" placeholder="Enter your password"
                value={password} onChange={(e) => setPassword(e.target.value)} required
                style={{
                  width: "100%", padding: "13px 16px",
                  border: "1.5px solid #e2e8f0", borderRadius: "10px",
                  fontSize: "15px", outline: "none", boxSizing: "border-box",
                  background: "#f8fafc", color: "#0f172a"
                }}
              />
            </div>

            <button type="submit" disabled={loading} style={{
              width: "100%", padding: "14px",
              background: loading ? "#93c5fd" : "linear-gradient(135deg, #0f2878, #2563eb)",
              color: "white", border: "none", borderRadius: "10px",
              fontSize: "15px", fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 4px 20px rgba(37,99,235,0.35)"
            }}>
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <p style={{ fontSize: "14px", color: "#64748b" }}>
              Don't have an account?{" "}
              <a href="/company/register" style={{ color: "#2563eb", fontWeight: "600", textDecoration: "none" }}>
                Register Company
              </a>
            </p>
          </div>

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <a href="/login" style={{ color: "#94a3b8", fontSize: "13px", textDecoration: "none" }}>
              Student? Login here
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyLogin;