import React, { useState } from "react";
import axios from "axios";
import styles from "./Signup.module.css";

export default function UserSignup({ onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "USER", 
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await axios.post("http://localhost:3000/api/register/user", formData);

      setSuccess(" Signup successful! You can now login.");
      setTimeout(() => onClose(), 1500); 
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.response?.data?.message || "Signup failed.");
    }
  };

  return (
    <div className={styles["signup-container"]}>
      <h2 className={styles["signup-title"]}>User Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          className={styles["signup-input"]}
          type="text"
          name="name"
          placeholder="Enter Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className={styles["signup-input"]}
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          className={styles["signup-input"]}
          type="text"
          name="address"
          placeholder="Enter Address"
          value={formData.address}
          onChange={handleChange}
          required
        />
        <input
          className={styles["signup-input"]}
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        
        <input type="hidden" name="role" value="USER" />

        <button type="submit" className={styles["signup-btn"]}>
          Register
        </button>
        {error && <div className={styles["signup-error"]}>{error}</div>}
        {success && <div className={styles["signup-success"]}>{success}</div>}
      </form>

      <div className={styles["signup-back"]} onClick={onClose}>
        Back to Login
      </div>
    </div>
  );
}
