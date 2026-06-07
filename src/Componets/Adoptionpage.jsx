import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../Css/Adoptionpage.css";
import "../Css/Homepage.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const API = "http://localhost:5001";

function Adoption() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();
  const handleLogout = () => { localStorage.removeItem("user"); navigate("/login"); };

  const [activeCategory, setActiveCategory] = useState("All");
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPet, setSelectedPet] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  useEffect(() => {
    fetchPets();
  }, [activeCategory]);

  const fetchPets = async () => {
    setLoading(true);
    try {
      const query = activeCategory !== "All" ? `?category=${activeCategory}&status=Available` : `?status=Available`;
      const res = await fetch(`${API}/api/pets${query}`);
      const data = await res.json();
      setPets(data.data || []);
    } catch {}
    setLoading(false);
  };

  const handleAdoptClick = (pet) => {
    if (!user) { navigate("/login"); return; }
    setSelectedPet(pet);
    setSubmitted(false);
    setForm({
      name: `${user.firstname} ${user.lastname}`,
      email: user.email,
      phone: user.phone,
      message: "",
    });
  };

  const handleClose = () => { setSelectedPet(null); setSubmitted(false); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/api/pets/adopt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          petId: selectedPet._id,
          petName: selectedPet.name,
          userId: user?._id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });
      if (res.ok) setSubmitted(true);
    } catch {}
    setSubmitting(false);
  };

  const categories = ["All", "Dog", "Cat", "Bird", "Other"];

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <a className="navbar-brand" href="/"><i className="bi bi-heart-fill"></i> PawsHome</a>
          <button className="navbar-toggler" type="button"><span className="navbar-toggler-icon">&#9776;</span></button>
          <div className="navbar-links">
            <ul className="nav-list">
              <li><a className="nav-link" href="/">Home</a></li>
              <li><a className="nav-link active" href="/adoption">Adopt Pets</a></li>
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
                  <a href="/signup" className="btn btn-primary">Sign Up</a>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section className="page-header">
        <div className="container">
          <h1>Adopt a Pet</h1>
          <p>Find your new best friend from our collection of adorable pets</p>
        </div>
      </section>

      <section className="category-section">
        <div className="container category-buttons">
          {categories.map((cat) => (
            <button key={cat} className={`category-btn ${activeCategory === cat ? "active" : ""}`} onClick={() => setActiveCategory(cat)}>
              {cat === "All" ? "All Pets" : `${cat}s`}
            </button>
          ))}
        </div>
      </section>

      <section className="pets-section">
        <div className="container">
          {loading ? (
            <div className="no-pets"><i className="bi bi-hourglass-split"></i><p>Loading pets...</p></div>
          ) : pets.length === 0 ? (
            <div className="no-pets"><i className="bi bi-emoji-frown"></i><p>No pets available in this category yet.</p></div>
          ) : (
            <div className="pets-grid">
              {pets.map((pet) => (
                <div className="pet-card" key={pet._id}>
                  <img src={pet.image || "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=600"} alt={pet.name} />
                  <div className="pet-card-body">
                    <span className="price-tag">${pet.price}</span>
                    <h3 className="pet-name">{pet.name}</h3>
                    <p className="pet-breed">{pet.breed}</p>
                    <p className="pet-age"><i className="bi bi-clock"></i> {pet.age}</p>
                    <p className="pet-description">{pet.description}</p>
                    <button className="adopt-btn" onClick={() => handleAdoptClick(pet)}>Adopt Now</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedPet && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleClose}><i className="bi bi-x-lg"></i></button>
            {submitted ? (
              <div className="modal-success">
                <div className="success-icon"><i className="bi bi-check-circle-fill"></i></div>
                <h3>Request Submitted!</h3>
                <p>Your adoption request for <strong>{selectedPet.name}</strong> has been received. We'll contact you within 24 hours.</p>
                <button className="adopt-btn" onClick={handleClose}>Close</button>
              </div>
            ) : (
              <>
                <div className="modal-pet-info">
                  <img src={selectedPet.image || "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=200"} alt={selectedPet.name} />
                  <div>
                    <span className="price-tag">${selectedPet.price}</span>
                    <h3>{selectedPet.name}</h3>
                    <p className="pet-breed">{selectedPet.breed}</p>
                    <p className="pet-age"><i className="bi bi-clock"></i> {selectedPet.age}</p>
                  </div>
                </div>
                <h4 className="modal-form-title">Your Details</h4>
                <form onSubmit={handleSubmit} className="modal-form">
                  <div className="modal-form-group">
                    <label>Full Name</label>
                    <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="modal-form-group">
                    <label>Email Address</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div className="modal-form-group">
                    <label>Phone Number</label>
                    <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                  </div>
                  <div className="modal-form-group">
                    <label>Message (Optional)</label>
                    <textarea rows="3" placeholder="Why do you want to adopt this pet?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}></textarea>
                  </div>
                  <button type="submit" className="adopt-btn" disabled={submitting}>
                    <i className="bi bi-heart-fill"></i> {submitting ? "Submitting..." : "Confirm Adoption Request"}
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

export default Adoption;
