import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ApiService from "../services/ApiService";
import "./AuthForm.css";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [token, setToken] = useState(searchParams.get("token") || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      await ApiService.resetPassword({ email, token, newPassword });
      setMessage("Your password has been successfully reset. You can now log in.");
      setLoading(false);
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      setLoading(false);
      setError("Failed to reset password. The link might be expired or invalid.");
    }
  };

  return (
    <div className="auth-page-container fade-in">
      <div className="auth-image-pane register-image">
        <div className="auth-image-overlay">
          <h3>The Silent Authority.</h3>
          <p>Experience digital craftsmanship rooted in editorial precision and tonal sophistication.</p>
        </div>
      </div>

      <div className="auth-form-pane">
        <div className="auth-form-wrapper">
          <div className="back-to-home" onClick={() => navigate("/login")}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: "6px"}}>
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Login
          </div>
          <div className="auth-header">
            <h2>Set New Password</h2>
            <p>Please enter your new password below.</p>
          </div>

          {error && <p className="error-message">{error}</p>}
          {message && <p className="success-message" style={{ color: "#059669", backgroundColor: "#ecfdf5", padding: "12px", borderRadius: "8px", border: "1px solid rgba(5, 150, 105, 0.2)", marginBottom: "16px", fontSize: "14px", fontWeight: "500" }}>{message}</p>}

          <form onSubmit={handleReset} className="auth-form">
            <label>EMAIL ADDRESS</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="name@domain.com"
            />
            { !searchParams.get("token") && 
              <>
                <label>RECOVERY TOKEN</label>
                <input
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  required
                  placeholder="Enter token from email"
                />
              </>
            }
            <label>NEW PASSWORD</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              placeholder="Enter new password"
            />
            <label>CONFIRM NEW PASSWORD</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Confirm new password"
            />

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? "Resetting..." : "RESET PASSWORD"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
