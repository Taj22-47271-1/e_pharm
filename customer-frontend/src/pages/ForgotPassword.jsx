import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/forgot-password", {
        email,
      });

      alert("OTP Sent To Email");

      navigate("/reset-password");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to send OTP");
    }
  };

  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit} className="auth-card">
        <h2 className="auth-title">Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit" className="auth-btn">
          Send OTP
        </button>

        <div className="auth-links">
          <Link to="/reset-password">
            Verify OTP & Reset Password
          </Link>
        </div>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="back-btn"
        >
          Back to Login
        </button>
      </form>
    </div>
  );
}

export default ForgotPassword;