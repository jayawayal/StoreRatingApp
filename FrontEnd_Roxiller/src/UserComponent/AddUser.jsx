import React, { useState } from "react";
import axios from "axios";
import styles from "../UserComponent/AddUser.module.css";

export default function AddUser() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "USER" // Default role
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/register/user", form);
      setMessage(res.data.message || "User added successfully!");

      // Reset the form
      setForm({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "USER"
      });

      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding user");

      setTimeout(() => {
        setMessage("");
      }, 3000);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Add User</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        ></textarea>

        {/* Role selection */}
        <label className={styles.label}>Select Role:</label>
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="USER">Normal User</option>
          <option value="OWNER">Store Owner</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button type="submit">Add User</button>
      </form>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}
