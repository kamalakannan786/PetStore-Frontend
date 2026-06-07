import React from "react";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../Css/Petdetails.css";
import "../Css/Homepage.css";

function PetDetails() {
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
              <li><Link className="nav-link active" to="/adoption">Adopt Pets</Link></li>
              <li><Link className="nav-link" to="/seller">Sell Pets</Link></li>
              <li><Link className="nav-link" to="/about">About</Link></li>
              <li><Link className="nav-link" to="/contact">Contact</Link></li>
            </ul>
            <div className="nav-buttons">
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Pet Details Section */}
      <section className="pet-details-section">
        <div className="container">
          <Link to="/adoption" className="back-link">
            <i className="bi bi-arrow-left"></i> Back to Adoption
          </Link>

          <div className="pet-details-row">
            {/* Image Gallery */}
            <div className="pet-gallery">
              <div className="main-image">
                <img
                  src="https://images.pexels.com/photos/4587995/pexels-photo-4587995.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Max"
                />
                <div className="image-badge">
                  <i className="bi bi-camera-fill"></i> 8 Photos
                </div>
              </div>
              <div className="thumbnail-grid">
                {[1,2,3,4].map((i) => (
                  <img
                    key={i}
                    src={`https://images.pexels.com/photos/4587995/pexels-photo-4587995.jpeg?auto=compress&cs=tinysrgb&w=200`}
                    alt={`Thumbnail ${i}`}
                  />
                ))}
              </div>
            </div>

            {/* Pet Info */}
            <div className="pet-info">
              <div className="pet-header">
                <div>
                  <span className="pet-status">Available</span>
                  <h1>Max</h1>
                  <p className="pet-breed">Golden Retriever</p>
                </div>
                <div className="pet-price">$250</div>
              </div>

              <div className="pet-quick-info">
                <div className="info-item">
                  <i className="bi bi-calendar-check"></i>
                  <div>
                    <span className="label">Age</span>
                    <span className="value">2 years old</span>
                  </div>
                </div>
                <div className="info-item">
                  <i className="bi bi-gender-ambiguous"></i>
                  <div>
                    <span className="label">Gender</span>
                    <span className="value">Male</span>
                  </div>
                </div>
                <div className="info-item">
                  <i className="bi bi-rulers"></i>
                  <div>
                    <span className="label">Size</span>
                    <span className="value">Large</span>
                  </div>
                </div>
                <div className="info-item">
                  <i className="bi bi-palette"></i>
                  <div>
                    <span className="label">Color</span>
                    <span className="value">Golden</span>
                  </div>
                </div>
              </div>

              <div className="pet-description">
                <h3>About Max</h3>
                <p>
                  Max is a friendly and playful Golden Retriever who loves spending time with family.
                  He's great with kids, other pets, and enjoys outdoor activities like running and
                  playing fetch. Max has been fully vaccinated, neutered, and is microchipped.
                </p>
                <p>
                  He's a well-trained dog who knows basic commands and is house-trained. Max would
                  thrive in an active household with a yard where he can play and exercise regularly.
                </p>
              </div>

              <div className="pet-features">
                <h3>Features</h3>
                <div className="features-grid">
                  <span className="feature-tag"><i className="bi bi-check-circle-fill"></i> Vaccinated</span>
                  <span className="feature-tag"><i className="bi bi-check-circle-fill"></i> Neutered</span>
                  <span className="feature-tag"><i className="bi bi-check-circle-fill"></i> House Trained</span>
                  <span className="feature-tag"><i className="bi bi-check-circle-fill"></i> Microchipped</span>
                  <span className="feature-tag"><i className="bi bi-check-circle-fill"></i> Kid Friendly</span>
                  <span className="feature-tag"><i className="bi bi-check-circle-fill"></i> Pet Friendly</span>
                </div>
              </div>

              <div className="action-buttons">
                <button className="btn btn-primary btn-lg">
                  <i className="bi bi-heart-fill"></i> Adopt Max
                </button>
                <button className="btn btn-outline btn-lg">
                  <i className="bi bi-share"></i> Share
                </button>
              </div>
            </div>
          </div>

          {/* Seller Info Card */}
          <div className="seller-card">
            <h3>Contact Seller</h3>
            <div className="seller-info">
              <div className="seller-avatar">
                <i className="bi bi-person-circle"></i>
              </div>
              <div>
                <h4>John Smith</h4>
                <p className="seller-location">
                  <i className="bi bi-geo-alt"></i> San Francisco, CA
                </p>
                <p className="seller-member">Member since 2023</p>
              </div>
            </div>
            <div className="contact-actions">
              <button className="btn btn-primary">
                <i className="bi bi-envelope"></i> Send Message
              </button>
              <button className="btn btn-outline">
                <i className="bi bi-telephone"></i> Call Seller
              </button>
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

export default PetDetails;
