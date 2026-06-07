import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../Css/About.css";
import "../Css/Homepage.css";

function About() {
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
              <li><Link className="nav-link active" to="/about">About</Link></li>
              <li><Link className="nav-link" to="/contact">Contact</Link></li>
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

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <span className="section-tag">🐾 About Us</span>
            <h1>We Connect Pets with <span>Loving Families</span></h1>
            <p>PawsHome is dedicated to making pet adoption easier, safer, and more joyful for everyone involved.</p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-row">
            <div className="mission-image">
              <img src="https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Mission" />
            </div>
            <div className="mission-content">
              <span className="section-tag">✨ Our Mission</span>
              <h2>Making Pet Adoption Simple & Accessible</h2>
              <p>
                At PawsHome, we believe every pet deserves a loving home. Our mission is to connect
                compassionate families with adorable pets looking for their forever homes.
              </p>
              <p>
                We provide a safe, transparent platform where pet lovers can browse, connect, and
                adopt with confidence. Our goal is to reduce pet homelessness and create lasting
                bonds between pets and families.
              </p>
              <div className="mission-stats">
                <div className="stat-box">
                  <div className="stat-number">2.5k+</div>
                  <div className="stat-label">Pets Adopted</div>
                </div>
                <div className="stat-box">
                  <div className="stat-number">1.8k+</div>
                  <div className="stat-label">Happy Families</div>
                </div>
                <div className="stat-box">
                  <div className="stat-number">150+</div>
                  <div className="stat-label">Trusted Sellers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">💎 Our Values</span>
            <h2 className="section-title">What We Stand For</h2>
          </div>
          <div className="values-grid">
            {[
              { icon: "bi-shield-check", title: "Trust & Safety", desc: "All pets and sellers are verified for your peace of mind." },
              { icon: "bi-heart", title: "Compassion", desc: "We care deeply about the welfare of every pet on our platform." },
              { icon: "bi-people", title: "Community", desc: "Building a supportive community of pet lovers worldwide." },
              { icon: "bi-star", title: "Excellence", desc: "Providing the best experience for pets, families, and sellers." },
            ].map((v, i) => (
              <div className="value-card" key={i}>
                <div className="value-icon-wrap">
                  <i className={`bi ${v.icon}`}></i>
                </div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">👥 Our Team</span>
            <h2 className="section-title">Meet the People Behind PawsHome</h2>
          </div>
          <div className="team-grid">
            {[
              { name: "Sarah Johnson", role: "Founder & CEO", img: "https://i.pravatar.cc/300?img=1" },
              { name: "Michael Chen", role: "Head of Operations", img: "https://i.pravatar.cc/300?img=13" },
              { name: "Emily Davis", role: "Community Manager", img: "https://i.pravatar.cc/300?img=5" },
              { name: "David Wilson", role: "Lead Developer", img: "https://i.pravatar.cc/300?img=12" },
            ].map((member, i) => (
              <div className="team-card" key={i}>
                <div className="team-image">
                  <img src={member.img} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <div className="team-social">
                  <a href="#"><i className="bi bi-linkedin"></i></a>
                  <a href="#"><i className="bi bi-twitter-x"></i></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Find Your Perfect Pet?</h2>
            <p>Browse through hundreds of adorable pets waiting for their forever home.</p>
            <Link to="/adoption" className="btn btn-primary btn-lg">
              <i className="bi bi-search-heart"></i> Start Browsing
            </Link>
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

export default About;
