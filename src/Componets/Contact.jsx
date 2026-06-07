import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../Css/Contact.css";
import "../Css/Homepage.css";

function Contact() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();
  const handleLogout = () => { localStorage.removeItem("user"); navigate("/login"); };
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
              <li><Link className="nav-link" to="/">Home</Link></li>
              <li><Link className="nav-link" to="/adoption">Adopt Pets</Link></li>
              <li><Link className="nav-link" to="/seller">Sell Pets</Link></li>
              <li><Link className="nav-link" to="/about">About</Link></li>
              <li><Link className="nav-link active" to="/contact">Contact</Link></li>
            </ul>
            <div className="nav-buttons">
              {user ? (
                <>
                  <span className="btn btn-outline" style={{ cursor: "default" }}><i className="bi bi-person-circle"></i> {user.firstname}</span>
                  <button onClick={handleLogout} className="btn btn-primary"><i className="bi bi-box-arrow-right"></i> Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline">Login</Link>
                  <Link to="/signup" className="btn btn-primary">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Contact Hero */}
      <section className="contact-hero">
        <div className="container">
          <span className="section-tag">📬 Contact Us</span>
          <h1>We'd Love to <span>Hear From You</span></h1>
          <p>Have a question or feedback? Reach out to us anytime and we'll get back to you soon.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-row">

            {/* Info Cards */}
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>Our friendly team is here to help you with any questions about adopting or listing pets.</p>

              <div className="info-cards">
                {[
                  { icon: "bi-envelope-fill", title: "Email Us", detail: "kamalakannan00786@gmail.com", sub: "We reply within 24 hours" },
                  { icon: "bi-telephone-fill", title: "Call Us", detail: "+91 9092966179", sub: "Mon–Fri, 9am–6pm" },
                  { icon: "bi-geo-alt-fill", title: "Visit Us", detail: "13/1 New Street", sub: "Coimbatore, Tamilnadu" },
                  { icon: "bi-chat-dots-fill", title: "Live Chat", detail: "Chat with our team", sub: "Available 24/7" },
                ].map((item, i) => (
                  <div className="info-card" key={i}>
                    <div className="info-icon-wrap">
                      <i className={`bi ${item.icon}`}></i>
                    </div>
                    <div>
                      <h4>{item.title}</h4>
                      <p className="info-detail">{item.detail}</p>
                      <p className="info-sub">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-card">
              <h2>Send a Message</h2>
              <form className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" placeholder="John" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" placeholder="Smith" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select>
                    <option value="">Select a subject</option>
                    <option>Pet Adoption Query</option>
                    <option>Listing a Pet</option>
                    <option>Account Support</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows="5" placeholder="Write your message here..."></textarea>
                </div>
                <button type="submit" className="contact-submit-btn">
                  <i className="bi bi-send-fill"></i> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container footer-inner">
          <div className="footer-brand">
            <i className="bi bi-heart-fill"></i> PawsHome
          </div>
          <p>We are a simple platform connecting pet lovers with adorable animals around the world.</p>
          <div className="social-icons">
            <a href="https://facebook.com"><i className="bi bi-facebook"></i></a>
            <a href="https://instagram.com"><i className="bi bi-instagram"></i></a>
            <a href="https://twitter.com"><i className="bi bi-twitter-x"></i></a>
          </div>
          <div className="footer-divider"></div>
          <div className="copyright">
            <p>© 2026 PawsHome. Made with ❤️ for pets.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Contact;
