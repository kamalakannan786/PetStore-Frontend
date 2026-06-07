import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../Css/Signuppage.css";
import "../Css/Homepage.css";

function Signup() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const handleLogout = () => { localStorage.removeItem("user"); navigate("/login"); };
  const [showTerms, setShowTerms] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [termsError, setTermsError] = useState("");
  const [form, setForm] = useState({ firstname: "", lastname: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleTermsAccept = () => {
    setAgreed(true);
    setTermsError("");
    setShowTerms(false);
  };

  const handleTermsDecline = () => {
    setAgreed(false);
    setShowTerms(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) {
      setTermsError("You must agree to the Terms & Conditions to continue.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setTermsError("");
    setError("");
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5001"}/api/user/signup`,{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstname: form.firstname,
          lastname: form.lastname,
          email: form.email,
          password: form.password,
          phone: form.phone,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("Account created successfully! Redirecting to login...");
        setForm({ firstname: "", lastname: "", email: "", phone: "", password: "", confirmPassword: "" });
        setAgreed(false);
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setError(data.message || "Signup failed.");
      }
    } catch {
      setError("Server error. Please try again.");
    }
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
                  <a href="/login" className="btn btn-outline">Login</a>
                  <a href="/signup" className="btn btn-primary active">Sign Up</a>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Signup Section */}
      <div className="signup-container">
        <div className="signup-card">
          <div className="signup-header">
            <div className="signup-icon-wrap">
              <i className="bi bi-person-plus-fill signup-icon"></i>
            </div>
            <h3>Create Account</h3>
            <p>Join PawsHome and find your perfect pet!</p>
          </div>

          <form onSubmit={handleSubmit}>
            <label>First Name</label>
            <div className="icon-input">
              <i className="bi bi-person"></i>
              <input type="text" name="firstname" placeholder="Enter your first name" value={form.firstname} onChange={handleChange} required />
            </div>

            <label>Last Name</label>
            <div className="icon-input">
              <i className="bi bi-person"></i>
              <input type="text" name="lastname" placeholder="Enter your last name" value={form.lastname} onChange={handleChange} required />
            </div>

            <label>Email Address</label>
            <div className="icon-input">
              <i className="bi bi-envelope"></i>
              <input type="email" name="email" placeholder="Enter your email" value={form.email} onChange={handleChange} required />
            </div>

            <label>Phone Number</label>
            <div className="icon-input">
              <i className="bi bi-telephone"></i>
              <input type="tel" name="phone" placeholder="Enter your phone number" value={form.phone} onChange={handleChange} required />
            </div>

            <label>Password</label>
            <div className="icon-input">
              <i className="bi bi-lock"></i>
              <input type="password" name="password" placeholder="Create a password" value={form.password} onChange={handleChange} required />
            </div>

            <label>Confirm Password</label>
            <div className="icon-input">
              <i className="bi bi-lock-fill"></i>
              <input type="password" name="confirmPassword" placeholder="Confirm your password" value={form.confirmPassword} onChange={handleChange} required />
            </div>

            <div className="signup-terms">
              <label>
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    setTermsError("");
                  }}
                />
                I agree to the{" "}
                <button
                  type="button"
                  className="terms-link"
                  onClick={() => setShowTerms(true)}
                >
                  Terms & Conditions
                </button>
              </label>
              {agreed && (
                <span className="terms-accepted">
                  <i className="bi bi-check-circle-fill"></i> Terms accepted
                </span>
              )}
            </div>

            {termsError && <p className="terms-error">{termsError}</p>}
            {error && <p className="terms-error">{error}</p>}
            {message && <p style={{ color: "green", marginBottom: "8px" }}>{message}</p>}

            <button type="submit" className="signup-btn">
              Create Account
            </button>

            <p className="login-text">
              Already have an account?{" "}
              <Link to="/login">Login</Link>
            </p>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="signup-footer">
        <p>© 2026 PawsHome. All rights reserved.</p>
      </footer>

      {/* Terms & Conditions Modal */}
      {showTerms && (
        <div className="terms-overlay" onClick={() => setShowTerms(false)}>
          <div className="terms-modal" onClick={(e) => e.stopPropagation()}>
            <div className="terms-modal-header">
              <div className="terms-icon-wrap">
                <i className="bi bi-file-earmark-text-fill"></i>
              </div>
              <div>
                <h3>Terms & Conditions</h3>
                <p>Last updated: January 2026</p>
              </div>
              <button className="terms-close-btn" onClick={() => setShowTerms(false)}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="terms-body">
              {[
                {
                  title: "1. Acceptance of Terms",
                  content: "By creating an account on PawsHome, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our platform. These terms apply to all users including adopters, sellers, and visitors.",
                },
                {
                  title: "2. User Accounts",
                  content: "You are responsible for maintaining the confidentiality of your account credentials. You agree to provide accurate and up-to-date information during registration. PawsHome reserves the right to suspend or terminate accounts that violate our policies.",
                },
                {
                  title: "3. Pet Listings",
                  content: "All pet listings must be accurate and truthful. Sellers must provide correct information about the pet's health, age, breed, and vaccination status. Misleading listings will result in immediate account termination. PawsHome is not responsible for disputes between buyers and sellers.",
                },
                {
                  title: "4. Adoption Policy",
                  content: "PawsHome facilitates connections between pet seekers and sellers but does not directly participate in adoptions. Users are responsible for conducting proper due diligence before adopting a pet. We strongly encourage meeting the pet in person before finalizing any adoption.",
                },
                {
                  title: "5. Privacy Policy",
                  content: "We collect and use your personal information as described in our Privacy Policy. Your data will not be sold to third parties. We use industry-standard security measures to protect your information. By using PawsHome, you consent to our data collection practices.",
                },
                {
                  title: "6. Prohibited Activities",
                  content: "Users must not engage in fraudulent activities, post fake listings, harass other users, or attempt to circumvent our platform's security. Illegal pet trading, sale of endangered species, or any activity that harms animal welfare is strictly prohibited.",
                },
                {
                  title: "7. Changes to Terms",
                  content: "PawsHome reserves the right to modify these terms at any time. Users will be notified of significant changes via email. Continued use of the platform after changes constitutes acceptance of the updated terms.",
                },
              ].map((section, i) => (
                <div className="terms-section" key={i}>
                  <h4>{section.title}</h4>
                  <p>{section.content}</p>
                </div>
              ))}
            </div>

            <div className="terms-modal-footer">
              <button className="terms-decline-btn" onClick={handleTermsDecline}>
                <i className="bi bi-x-circle"></i> Decline
              </button>
              <button className="terms-accept-btn" onClick={handleTermsAccept}>
                <i className="bi bi-check-circle-fill"></i> I Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Signup;
