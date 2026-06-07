import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../Css/Admin.css";

const API = "http://localhost:5001";

function Admin() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    if (!user || user.role !== "admin") { navigate("/"); }
  }, []);

  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [pets, setPets] = useState([]);
  const [adoptions, setAdoptions] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [editRole, setEditRole] = useState("");

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [s, u, p, a] = await Promise.all([
        fetch(`${API}/api/admin/dashboard`).then(r => r.json()),
        fetch(`${API}/api/admin/users`).then(r => r.json()),
        fetch(`${API}/api/admin/pets`).then(r => r.json()),
        fetch(`${API}/api/admin/adoptions`).then(r => r.json()),
      ]);
      setStats(s);
      setUsers(u.data || []);
      setPets(p.data || []);
      setAdoptions(a.data || []);
    } catch {}
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await fetch(`${API}/api/admin/users/${id}`, { method: "DELETE" });
    setUsers(users.filter(u => u._id !== id));
  };

  const saveRole = async () => {
    await fetch(`${API}/api/admin/users/${editingUser._id}/role`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: editRole }),
    });
    setUsers(users.map(u => u._id === editingUser._id ? { ...u, role: editRole } : u));
    setEditingUser(null);
  };

  const deletePet = async (id) => {
    if (!window.confirm("Delete this pet?")) return;
    await fetch(`${API}/api/admin/pets/${id}`, { method: "DELETE" });
    setPets(pets.filter(p => p._id !== id));
  };

  const updatePetStatus = async (id, status) => {
    await fetch(`${API}/api/admin/pets/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setPets(pets.map(p => p._id === id ? { ...p, status } : p));
  };

  const updateAdoptionStatus = async (id, status) => {
    await fetch(`${API}/api/admin/adoptions/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setAdoptions(adoptions.map(a => a._id === id ? { ...a, status } : a));
  };

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <div className="admin-brand"><i className="bi bi-shield-check"></i> Admin Panel</div>
        <nav className="admin-nav">
          {[
            { key: "dashboard", icon: "bi-speedometer2", label: "Dashboard" },
            { key: "users",     icon: "bi-people",       label: "Users" },
            { key: "pets",      icon: "bi-heart",         label: "Pets" },
            { key: "adoptions", icon: "bi-clipboard-check", label: "Adoptions" },
          ].map(tab => (
            <button key={tab.key} className={`nav-btn ${activeTab === tab.key ? "active" : ""}`} onClick={() => setActiveTab(tab.key)}>
              <i className={`bi ${tab.icon}`}></i> {tab.label}
            </button>
          ))}
        </nav>
        <button className="nav-btn" style={{ marginTop: "auto" }} onClick={() => navigate("/")}>
          <i className="bi bi-house"></i> Back to Site
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <h1>{{ dashboard: "Dashboard", users: "User Management", pets: "Pet Management", adoptions: "Adoption Requests" }[activeTab]}</h1>
        </header>

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div className="admin-content">
            <div className="stats-grid">
              {[
                { label: "Total Users",       value: stats.totalUsers,     icon: "bi-people",         color: "#6c63ff" },
                { label: "Total Pets",        value: stats.totalPets,      icon: "bi-heart",           color: "#f77f00" },
                { label: "Available Pets",    value: stats.availablePets,  icon: "bi-check-circle",    color: "#2dc653" },
                { label: "Adoption Requests", value: stats.totalAdoptions, icon: "bi-clipboard-check", color: "#e63946" },
              ].map((s, i) => (
                <div className="stat-card" key={i} style={{ borderTop: `4px solid ${s.color}` }}>
                  <i className={`bi ${s.icon}`} style={{ color: s.color, fontSize: "2rem" }}></i>
                  <div className="stat-info">
                    <div className="stat-number">{s.value ?? "—"}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users */}
        {activeTab === "users" && (
          <div className="admin-content">
            <table className="admin-table">
              <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Actions</th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td>{u.firstname} {u.lastname}</td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td><span className={`status ${u.role}`}>{u.role}</span></td>
                    <td>
                      <button className="btn-action edit" onClick={() => { setEditingUser(u); setEditRole(u.role); }}><i className="bi bi-pencil"></i></button>
                      <button className="btn-action delete" onClick={() => deleteUser(u._id)}><i className="bi bi-trash"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pets */}
        {activeTab === "pets" && (
          <div className="admin-content">
            <table className="admin-table">
              <thead><tr><th>Name</th><th>Category</th><th>Breed</th><th>Price</th><th>Seller</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {pets.map(p => (
                  <tr key={p._id}>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>{p.breed}</td>
                    <td>${p.price}</td>
                    <td>{p.sellerName || "—"}</td>
                    <td>
                      <select value={p.status} onChange={(e) => updatePetStatus(p._id, e.target.value)} className="status-select">
                        <option>Available</option>
                        <option>Sold</option>
                        <option>Pending</option>
                      </select>
                    </td>
                    <td>
                      <button className="btn-action delete" onClick={() => deletePet(p._id)}><i className="bi bi-trash"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Adoptions */}
        {activeTab === "adoptions" && (
          <div className="admin-content">
            <table className="admin-table">
              <thead><tr><th>Pet</th><th>Applicant</th><th>Email</th><th>Phone</th><th>Message</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {adoptions.map(a => (
                  <tr key={a._id}>
                    <td>{a.petName}</td>
                    <td>{a.name}</td>
                    <td>{a.email}</td>
                    <td>{a.phone}</td>
                    <td>{a.message || "—"}</td>
                    <td>
                      <select value={a.status} onChange={(e) => updateAdoptionStatus(a._id, e.target.value)} className="status-select">
                        <option>Pending</option>
                        <option>Approved</option>
                        <option>Rejected</option>
                      </select>
                    </td>
                    <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Edit Role Modal */}
      {editingUser && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Role — {editingUser.firstname} {editingUser.lastname}</h3>
            <div className="form-group">
              <select value={editRole} onChange={(e) => setEditRole(e.target.value)}>
                <option value="user">User</option>
                <option value="seller">Seller</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="modal-actions">
              <button className="btn-save" onClick={saveRole}>Save</button>
              <button className="btn-cancel" onClick={() => setEditingUser(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
