import { useState } from "react";
import { loginStudent } from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginStudent({ email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      fontFamily: "'Segoe UI', sans-serif",
      background: "#f0f4ff"
    }}>
      {/* Left Panel */}
      <div style={{
        flex: 1,
        background: "linear-gradient(160deg, #0f2878 0%, #1a4db5 50%, #2563eb 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Background circles */}
        <div style={{ position: "absolute", top: "-80px", left: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", bottom: "-100px", right: "-60px", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

        {/* Logo */}
        <div style={{
          width: "70px", height: "70px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "20px",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "30px",
          border: "1px solid rgba(255,255,255,0.2)"
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="M12 3L2 9l10 6 10-6-10-6z" fill="white"/>
            <path d="M2 17l10 6 10-6" stroke="white" strokeWidth="2" fill="none"/>
            <path d="M2 13l10 6 10-6" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none"/>
          </svg>
        </div>

        <h1 style={{ color: "white", fontSize: "32px", fontWeight: "700", margin: "0 0 12px", textAlign: "center" }}>
          Smart AI Micro<br/>Internship System
        </h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "15px", textAlign: "center", lineHeight: "1.7", maxWidth: "320px" }}>
          Bridge the gap between academic learning and real-world industry experience
        </p>

        {/* Features */}
        <div style={{ marginTop: "50px", width: "100%", maxWidth: "320px" }}>
          {[
            { icon: "🤖", text: "AI-Powered Matching" },
            { icon: "📊", text: "Performance Analytics" },
            { icon: "🏆", text: "Verified Certificates" },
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
        width: "480px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 50px",
        background: "white"
      }}>
        <div style={{ width: "100%" }}>
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "28px", fontWeight: "700", color: "#0f172a", margin: "0 0 8px" }}>
              Welcome back
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b", margin: 0 }}>
              Sign in to your student account
            </p>
          </div>

          {error && (
            <div style={{
              background: "#fef2f2", border: "1px solid #fecaca",
              color: "#dc2626", padding: "12px 16px",
              borderRadius: "10px", marginBottom: "20px",
              fontSize: "14px", display: "flex", alignItems: "center", gap: "8px"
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
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: "100%", padding: "13px 16px",
                  border: "1.5px solid #e2e8f0",
                  borderRadius: "10px", fontSize: "15px",
                  outline: "none", boxSizing: "border-box",
                  background: "#f8fafc", color: "#0f172a",
                  transition: "all 0.2s"
                }}
              />
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px" }}>
                PASSWORD
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%", padding: "13px 16px",
                  border: "1.5px solid #e2e8f0",
                  borderRadius: "10px", fontSize: "15px",
                  outline: "none", boxSizing: "border-box",
                  background: "#f8fafc", color: "#0f172a"
                }}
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
                boxShadow: "0 4px 20px rgba(37,99,235,0.35)",
                transition: "all 0.2s"
              }}
            >
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <p style={{ fontSize: "14px", color: "#64748b" }}>
              Don't have an account?{" "}
              <a href="/register" style={{ color: "#2563eb", fontWeight: "600", textDecoration: "none" }}>
                Create Account
              </a>
            </p>
          </div>

          <div style={{ marginTop: "40px", paddingTop: "30px", borderTop: "1px solid #f1f5f9", textAlign: "center" }}>
            <p style={{ fontSize: "12px", color: "#94a3b8" }}>
              SZABIST Islamabad — Spring 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;