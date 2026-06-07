import React, { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../Css/Homepage.css";
import { Link, useNavigate } from "react-router-dom";

function HomePage() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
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
              <li><a className="nav-link active" href="/">Home</a></li>
              <li><Link className="nav-link" to="/adoption">Adopt Pets</Link></li>
              <li><Link className="nav-link" to="/seller">Sell Pets</Link></li>
              <li><Link className="nav-link" to="/about">About</Link></li>
              <li><Link className="nav-link" to="/contact">Contact</Link></li>
            </ul>
            <div className="nav-buttons">
              {user ? (
                <>
                  <span className="btn btn-outline" style={{ cursor: "default" }}>
                    <i className="bi bi-person-circle"></i> {user.firstname}
                  </span>
                  <button onClick={handleLogout} className="btn btn-primary">
                    <i className="bi bi-box-arrow-right"></i> Logout
                  </button>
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

      {/* Hero */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-row">
            <div className="hero-content">
              <div className="hero-badge">
                <i className="bi bi-stars"></i> #1 Pet Adoption Platform
              </div>
              <h1>Find Your Perfect <span>Pet Companion</span></h1>
              <p>
                Welcome to PawsHome! We connect lovely pets with caring families.
                Browse our collection of adorable dogs, cats, birds and find your
                new best friend today.
              </p>
              <div className="hero-buttons">
                <Link to="/adoption" className="btn btn-primary btn-lg">
                  <i className="bi bi-search-heart"></i> Browse Pets
                </Link>
                {user && (
                  <Link to="/seller" className="btn btn-outline btn-lg">
                    <i className="bi bi-plus-circle"></i> List Your Pet
                  </Link>
                )}
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Pets Available</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">1.2k</div>
                  <div className="stat-label">Happy Families</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Breeds</div>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <img
                src="https://images.pexels.com/photos/406014/pexels-photo-406014.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Cute puppy"
                className="hero-img"
              />
              <div className="hero-img-badge">
                <i className="bi bi-patch-check-fill"></i> Verified & Trusted Pets
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pets */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">🐾 Featured</span>
            <h2 className="section-title">Meet Our Featured Pets</h2>
            <p className="section-subtitle">Hand-picked adorable companions waiting for a loving home</p>
          </div>
          <div className="cards-grid">
            {[
              {
                name: "Max",
                breed: "Golden Retriever · 2 years",
                desc: "Friendly and playful! Great with kids and other pets.",
                img: "https://images.pexels.com/photos/4587995/pexels-photo-4587995.jpeg?auto=compress&cs=tinysrgb&w=400",
              },
              {
                name: "Luna",
                breed: "Persian Cat · 1 year",
                desc: "Calm and loving companion. Loves to cuddle!",
                img: "https://images.pexels.com/photos/617278/pexels-photo-617278.jpeg?auto=compress&cs=tinysrgb&w=400",
              },
              {
                name: "Blue",
                breed: "Parakeet · 6 months",
                desc: "Beautiful singing bird. Easy to care for.",
                img: "https://images.pexels.com/photos/45851/bird-blue-cristata-cyanocitta-45851.jpeg?auto=compress&cs=tinysrgb&w=400",
              },
            ].map((pet, index) => (
              <div className="pet-card" key={index}>
                <div className="pet-card-img-wrap">
                  <img src={pet.img} alt={pet.name} />
                </div>
                <div className="card-body">
                  <h5 className="pet-card-title">{pet.name}</h5>
                  <p className="pet-breed">{pet.breed}</p>
                  <p className="pet-desc">{pet.desc}</p>
                  <Link to="/adoption" className="btn btn-primary">
                    <i className="bi bi-heart"></i> View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="section-footer">
            <Link to="/adoption" className="btn btn-outline btn-lg">View All Pets</Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">✨ What We Offer</span>
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">Everything you need to find and care for your perfect pet</p>
          </div>
          <div className="services-grid">
            {[
              { icon: "bi-search-heart", title: "Pet Adoption", desc: "Find your perfect companion from our wide selection of loving pets." },
              { icon: "bi-shop", title: "Pet Selling", desc: "List your pets and connect with genuine, caring pet lovers." },
              { icon: "bi-chat-heart", title: "Pet Care Tips", desc: "Expert guidance for caring for your new family member." },
            ].map((s, i) => (
              <div className="service-box" key={i}>
                <div className="service-icon-wrap">
                  <i className={`bi ${s.icon} service-icon`}></i>
                </div>
                <h5>{s.title}</h5>
                <p>{s.desc}</p>
              </div>
            ))}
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

export default HomePage;
