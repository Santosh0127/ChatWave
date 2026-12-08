
import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Mail, ArrowLeft } from "lucide-react";
import "../Auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    alert("Password reset feature will be connected to backend soon.");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <MessageCircle size={27} />
        </div>

        <h1>Forgot Password?</h1>
        <p className="auth-subtitle">
          Enter your email address to reset your password.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <div className="auth-input">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button className="auth-submit" type="submit">
            Send Reset Link
          </button>
        </form>

        <p className="auth-switch">
          <Link to="/login">
            <ArrowLeft size={14} /> Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
