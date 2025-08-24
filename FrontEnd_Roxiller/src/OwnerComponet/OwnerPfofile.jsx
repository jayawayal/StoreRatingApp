import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "../OwnerComponet/profile.module.css"; 

function OwnerProfile() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name: "", email: "", address: "" });
  const [passwords, setPasswords] = useState({ oldPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data.data || {});
      } catch (err) {
        console.error("Profile fetch error:", err.response || err);
        setError(err.response?.data?.message || "Failed to load profile");
      }
    };
    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const updateProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put("http://localhost:3000/api/profile/update", profile, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage(res.data.message);
      setError("");
      localStorage.setItem("profileUpdated", "true");
      setTimeout(() => navigate("/owner/dashboard"), 1500);
    } catch (err) {
      console.error("Profile update error:", err.response || err);
      setError(err.response?.data?.message || "Update failed");
      setMessage("");
    }
  };

  const updatePassword = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/profile/updatePassword", passwords, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage(res.data.message);
      setError("");
      setPasswords({ oldPassword: "", newPassword: "" });
      setTimeout(() => navigate("/owner/dashboard"), 1500);
    } catch (err) {
      console.error("Password update error:", err.response || err);
      setError(err.response?.data?.message || "Password update failed");
      setMessage("");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>👤 Owner Profile</h2>

      {message && <p className={styles.message}>{message}</p>}
      {error && <p className={styles.error}>{error}</p>}

      {/* Profile Update Form */}
      <form onSubmit={updateProfile} className={styles.form}>
        <h3>Update Profile</h3>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={profile.name || ""}
          onChange={handleChange}
          required
        />
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={profile.email || ""}
          onChange={handleChange}
          required
        />
        <label>Address</label>
        <input
          type="text"
          name="address"
          value={profile.address || ""}
          onChange={handleChange}
          required
        />
        <button type="submit" className={styles.button}>
          Update Profile
        </button>
      </form>

     
      <form onSubmit={updatePassword} className={styles.form}>
        <h3>Update Password</h3>
        <label>Old Password</label>
        <input
          type="password"
          name="oldPassword"
          value={passwords.oldPassword}
          onChange={handlePasswordChange}
          required
        />
        <label>New Password</label>
        <input
          type="password"
          name="newPassword"
          value={passwords.newPassword}
          onChange={handlePasswordChange}
          required
        />
        <button type="submit" className={styles.button}>
          Update Password
        </button>
      </form>
    </div>
  );
}

export default OwnerProfile;
