import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../Css/Sellerpage.css";
import "../Css/Homepage.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const API = "http://localhost:5001";

function Seller() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();
  const handleLogout = () => { localStorage.removeItem("user"); navigate("/login"); };

  const [form, setForm] = useState({ name: "", category: "", breed: "", age: "", price: "", description: "", image: "" });
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitMsg, setSubmitMsg] = useState("");

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    fetchMyPets();
  }, []);

  const fetchMyPets = async () => {
    try {
      const res = await fetch(`${API}/api/pets/seller/${user._id}`);
      const data = await res.json();
      setListings(data.data || []);
    } catch {}
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        setForm((f) => ({ ...f, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Pet name is required";
    if (!form.category) e.category = "Category is required";
    if (!form.breed.trim()) e.breed = "Breed is required";
    if (!form.age.trim()) e.age = "Age is required";
    if (!form.price.trim()) e.price = "Price is required";
    if (!form.description.trim()) e.description = "Description is required";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/pets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          sellerId: user._id,
          sellerName: `${user.firstname} ${user.lastname}`,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitMsg("Pet listed successfully!");
        setForm({ name: "", category: "", breed: "", age: "", price: "", description: "", image: "" });
        setPreview(null);
        setErrors({});
        fetchMyPets();
        setTimeout(() => setSubmitMsg(""), 3000);
      } else {
        setSubmitMsg(data.message || "Failed to list pet.");
      }
    } catch { setSubmitMsg("Server error. Try again."); }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this listing?")) return;
    await fetch(`${API}/api/pets/${id}`, { method: "DELETE" });
    setListings(listings.filter((l) => l._id !== id));
  };

  const toggleStatus = async (id, current) => {
    const newStatus = current === "Available" ? "Sold" : "Available";
    await fetch(`${API}/api/pets/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    setListings(listings.map((l) => l._id === id ? { ...l, status: newStatus } : l));
  };

  const handleReset = () => {
    setForm({ name: "", category: "", breed: "", age: "", price: "", description: "", image: "" });
    setPreview(null);
    setErrors({});
  };

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <a className="navbar-brand" href="/"><i className="bi bi-heart-fill"></i> PawsHome</a>
          <button className="navbar-toggler" type="button"><span className="navbar-toggler-icon">&#9776;</span></button>
          <div className="navbar-links">
            <ul className="nav-list">
              <li><a className="nav-link" href="/">Home</a></li>
              <li><a className="nav-link" href="/adoption">Adopt Pets</a></li>
              <li><a className="nav-link active" href="/seller">Sell Pets</a></li>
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

      <div className="page-header">
        <div className="container">
          <h1>Sell Your Pets</h1>
          <p>List your pets for adoption and connect with loving families</p>
        </div>
      </div>

      <section className="form-section">
        <div className="container">
          <div className="form-card">
            <h4>Add New Pet Listing</h4>
            {submitMsg && <p style={{ color: submitMsg.includes("success") ? "green" : "red", marginBottom: "10px" }}>{submitMsg}</p>}
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="field-group">
                  <input type="text" name="name" placeholder="Pet Name" value={form.name} onChange={handleChange} />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
                <div className="field-group">
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option value="">Select Category</option>
                    <option>Dog</option><option>Cat</option><option>Bird</option><option>Other</option>
                  </select>
                  {errors.category && <span className="field-error">{errors.category}</span>}
                </div>
                <div className="field-group">
                  <input type="text" name="breed" placeholder="Breed" value={form.breed} onChange={handleChange} />
                  {errors.breed && <span className="field-error">{errors.breed}</span>}
                </div>
                <div className="field-group">
                  <input type="text" name="age" placeholder="Age (e.g. 2 Years)" value={form.age} onChange={handleChange} />
                  {errors.age && <span className="field-error">{errors.age}</span>}
                </div>
                <div className="field-group">
                  <input type="number" name="price" placeholder="Price (USD)" value={form.price} onChange={handleChange} />
                  {errors.price && <span className="field-error">{errors.price}</span>}
                </div>
                <div className="field-group">
                  <div className="file-upload">
                    <label htmlFor="pet-image" className="file-label">
                      {preview ? <img src={preview} alt="preview" className="image-preview" /> : <><i className="bi bi-cloud-arrow-up"></i><span>Upload Photo</span></>}
                    </label>
                    <input id="pet-image" type="file" accept="image/*" onChange={handleImageChange} style={{ display: "none" }} />
                  </div>
                </div>
                <div className="field-group textarea-full">
                  <textarea name="description" rows="4" placeholder="Write about your pet..." value={form.description} onChange={handleChange}></textarea>
                  {errors.description && <span className="field-error">{errors.description}</span>}
                </div>
              </div>
              <div className="form-buttons">
                <button type="button" className="btn-reset" onClick={handleReset}><i className="bi bi-x-circle"></i> Clear</button>
                <button type="submit" className="seller-btn-primary" disabled={loading}>
                  <i className="bi bi-plus-circle"></i> {loading ? "Saving..." : "Add Listing"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="table-section">
        <div className="container">
          <div className="table-card">
            <h4>Your Listed Pets <span className="listing-count">{listings.length}</span></h4>
            {listings.length === 0 ? (
              <div className="no-listings"><i className="bi bi-inbox"></i><p>No pets listed yet. Add your first pet above!</p></div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr><th>Image</th><th>Name</th><th>Category</th><th>Breed</th><th>Age</th><th>Price</th><th>Status</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {listings.map((pet) => (
                      <tr key={pet._id}>
                        <td><img className="table-img" src={pet.image || "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=100"} alt={pet.name} /></td>
                        <td><strong>{pet.name}</strong></td>
                        <td>{pet.category}</td>
                        <td>{pet.breed}</td>
                        <td>{pet.age}</td>
                        <td><strong>${pet.price}</strong></td>
                        <td>
                          <span className={`status ${pet.status.toLowerCase()}`} onClick={() => toggleStatus(pet._id, pet.status)} title="Click to toggle" style={{ cursor: "pointer" }}>
                            {pet.status}
                          </span>
                        </td>
                        <td>
                          <button className="delete-btn" onClick={() => handleDelete(pet._id)}><i className="bi bi-trash3"></i></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Seller;
