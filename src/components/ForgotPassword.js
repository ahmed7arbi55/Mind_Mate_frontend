import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../services/ApiService";
import "./AuthForm.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleForgot = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await ApiService.forgotPassword({ email });
      setMessage("A password reset link has been sent to your email.");
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError("Failed to send reset link. Please check the email address and try again.");
    }
  };

  return (
    <div className="auth-page-container fade-in">
      <div className="auth-image-pane login-image">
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
            <h2>Reset Password</h2>
            <p>Enter your email address to receive a recovery link.</p>
          </div>

          {error && <p className="error-message">{error}</p>}
          {message && <p className="success-message" style={{ color: "#059669", backgroundColor: "#ecfdf5", padding: "12px", borderRadius: "8px", border: "1px solid rgba(5, 150, 105, 0.2)", marginBottom: "16px", fontSize: "14px", fontWeight: "500" }}>{message}</p>}

          <form onSubmit={handleForgot} className="auth-form">
            <label>EMAIL ADDRESS</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="name@domain.com"
            />

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? "Sending..." : "SEND RECOVERY LINK"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
