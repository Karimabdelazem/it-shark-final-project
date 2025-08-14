import React, { useState } from "react";

export default function Profile() {
  const [profile, setProfile] = useState({
    name: "Kareem Abdelazem",
    email: "kareem@example.com",
    phone: "0123456789",
    address: "Cairo, Egypt",
    avatar: "https://i.pravatar.cc/150?img=3"
  });

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(form);
    setEditing(false);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <div className="card shadow rounded-4 p-4">
        <div className="text-center mb-4">
          <img
            src={profile.avatar}
            alt="Avatar"
            className="rounded-circle"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />
        </div>
        {editing ? (
          <form onSubmit={handleSave}>
            <div className="mb-3">
              <label className="form-label">Name:</label>
              <input
                className="form-control"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email:</label>
              <input
                className="form-control"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Phone:</label>
              <input
                className="form-control"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Address:</label>
              <input
                className="form-control"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </div>
            <button className="btn btn-success w-100" type="submit">
              Save
            </button>
          </form>
        ) : (
          <>
            <h3 className="mb-2">{profile.name}</h3>
            <p className="mb-1"><strong>Email:</strong> {profile.email}</p>
            <p className="mb-1"><strong>Phone:</strong> {profile.phone}</p>
            <p className="mb-3"><strong>Address:</strong> {profile.address}</p>
            <button className="btn btn-primary w-100" onClick={() => setEditing(true)}>
              Edit Profile
            </button>
          </>
        )}
      </div>
    </div>
  );
}