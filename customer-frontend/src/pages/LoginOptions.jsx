import { useNavigate } from "react-router-dom";

function LoginOptions() {
  const navigate = useNavigate();

  return (
    <div className="system-home-page">
      <div className="login-option-card">
        <h1>Select Login Type</h1>

        <button onClick={() => (window.location.href = "http://localhost:5173")}>
          Login as Admin
        </button>

        <button onClick={() => (window.location.href = "http://localhost:5174")}>
          Login as Supplier
        </button>

        <button onClick={() => navigate("/customer-login")}>
          Login as Customer
        </button>

        <button
          className="option-back-btn"
          onClick={() => navigate("/")}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default LoginOptions;