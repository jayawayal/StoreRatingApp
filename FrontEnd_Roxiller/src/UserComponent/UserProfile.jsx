import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "../UserComponent/UserProfile.module.css";

export default function UserProfile() {
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const user_id = localStorage.getItem("user_id");


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/viewUser?role=USER", {
          headers: { Authorization: `Bearer ${token}` },
        });


        const me = res.data.data.find(u => u.user_id == user_id);
        if (me) {
          setForm({ name: me.name, email: me.email, address: me.address });
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [token, user_id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        "http://localhost:3000/api/updateProfile",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      alert(err.response?.data?.message || "Failed to update profile");
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className={styles.container}>
      <h2>👤 My Profile</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label>Name:</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Email:</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Address:</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className={styles.btn}>Update Profile</button>
      </form>
    </div>
  );
}
