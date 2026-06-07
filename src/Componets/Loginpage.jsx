import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../Css/Loginpage.css";
import "../Css/Homepage.css";

function Login() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const handleLogout = () => { localStorage.removeItem("user"); navigate("/login"); };
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotError, setForgotError] = useState("");
  const [forgotSent, setForgotSent] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5001"}/api/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data.data));
        navigate("/");
      } else {
        setError(data.message || "Login failed.");
      }
    } catch {
      setError("Server error. Please try again.");
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      setForgotError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail)) {
      setForgotError("Please enter a valid email address.");
      return;
    }
    setForgotError("");
    setForgotSent(true);
  };

  const handleForgotClose = () => {
    setShowForgot(false);
    setForgotEmail("");
    setForgotError("");
    setForgotSent(false);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <a className="navbar-brand" href="/">
            <i className="bi bi-heart-fill"></i> PawsHome
          </a>
          <button className="navbar-toggler" type="button">
            <span className="navbar-toggler-icon">&#9776;</span>
          </button>
          <div className="navbar-links">
            <ul className="nav-list">
              <li><a className="nav-link" href="/">Home</a></li>
              <li><a className="nav-link" href="/adoption">Adopt Pets</a></li>
              <li><a className="nav-link" href="/seller">Sell Pets</a></li>
              <li><a className="nav-link" href="/about">About</a></li>
              <li><a className="nav-link" href="/contact">Contact</a></li>
            </ul>
            <div className="nav-buttons">
              {user ? (
                <>
                  <span className="btn btn-outline" style={{ cursor: "default" }}><i className="bi bi-person-circle"></i> {user.firstname}</span>
                  <button onClick={handleLogout} className="btn btn-primary"><i className="bi bi-box-arrow-right"></i> Logout</button>
                </>
              ) : (
                <>
                  <a href="/login" className="btn btn-outline active">Login</a>
                  <a href="/signup" className="btn btn-primary">Sign Up</a>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Login Section */}
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-icon-wrap">
              <i className="bi bi-person-circle login-icon"></i>
            </div>
            <h3>Welcome Back!</h3>
            <p>Login to continue to PawsHome</p>
          </div>

          <form onSubmit={handleLoginSubmit}>
            <label>Email Address</label>
            <div className="icon-input">
              <i className="bi bi-envelope"></i>
              <input type="email" name="email" placeholder="Enter your email" value={form.email} onChange={handleChange} required />
            </div>

            <label>Password</label>
            <div className="icon-input">
              <i className="bi bi-lock"></i>
              <input type="password" name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} required />
            </div>

            <div className="login-options">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <button
                type="button"
                className="forgot-link"
                onClick={() => setShowForgot(true)}
              >
                Forgot password?
              </button>
            </div>

            {error && <p className="forgot-error">{error}</p>}

            <button type="submit" className="login-btn">Login</button>

            <p className="signup-text">
              Don't have an account?{" "}
              <Link to="/signup">Sign Up</Link>
            </p>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <p>© 2026 PawsHome. All rights reserved.</p>
      </footer>

      {/* Forgot Password Modal */}
      {showForgot && (
        <div className="modal-overlay" onClick={handleForgotClose}>
          <div className="forgot-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={handleForgotClose}>
              <i className="bi bi-x-lg"></i>
            </button>

            {forgotSent ? (
              <div className="forgot-success">
                <div className="forgot-success-icon">
                  <i className="bi bi-envelope-check-fill"></i>
                </div>
                <h3>Check Your Email</h3>
                <p>
                  We've sent a password reset link to <strong>{forgotEmail}</strong>.
                  Please check your inbox and follow the instructions.
                </p>
                <p className="forgot-note">
                  Didn't receive it? Check your spam folder or{" "}
                  <button
                    type="button"
                    className="resend-link"
                    onClick={() => setForgotSent(false)}
                  >
                    try again
                  </button>.
                </p>
                <button className="login-btn" onClick={handleForgotClose}>
                  Back to Login
                </button>
              </div>
            ) : (
              <>
                <div className="forgot-header">
                  <div className="forgot-icon-wrap">
                    <i className="bi bi-key-fill"></i>
                  </div>
                  <h3>Forgot Password?</h3>
                  <p>Enter your email and we'll send you a reset link.</p>
                </div>

                <form onSubmit={handleForgotSubmit}>
                  <label>Email Address</label>
                  <div className="icon-input">
                    <i className="bi bi-envelope"></i>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={forgotEmail}
                      onChange={(e) => {
                        setForgotEmail(e.target.value);
                        setForgotError("");
                      }}
                    />
                  </div>
                  {forgotError && (
                    <p className="forgot-error">{forgotError}</p>
                  )}
                  <button type="submit" className="login-btn">
                    <i className="bi bi-send"></i> Send Reset Link
                  </button>
                  <button
                    type="button"
                    className="back-to-login"
                    onClick={handleForgotClose}
                  >
                    <i className="bi bi-arrow-left"></i> Back to Login
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Login;
