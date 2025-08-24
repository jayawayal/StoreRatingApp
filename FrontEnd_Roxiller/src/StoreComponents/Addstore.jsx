import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "../StoreComponents/store.module.css";

export default function AddStore() {
  const [form, setForm] = useState({
    store_name: "",
    store_email: "",
    store_address: "",
    owner_id: "",
  });
  const [owners, setOwners] = useState([]); 
  const [message, setMessage] = useState("");

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  
  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/viewOwners");
        setOwners(res.data.data || []);
       
      } catch (err) {
        console.error("Error fetching owners", err);
      }
    };
    fetchOwners();
  }, []);

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/addStore", form);
      setMessage(res.data.message || "Store added successfully");

      
      setForm({
        store_name: "",
        store_email: "",
        store_address: "",
        owner_id: "",
      });

      
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding store");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Add Store</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          name="store_name"
          placeholder="Store Name"
          value={form.store_name}
          onChange={handleChange}
          required
        />
        <input
          name="store_email"
          type="email"
          placeholder="Store Email"
          value={form.store_email}
          onChange={handleChange}
          required
        />
        <textarea
          name="store_address"
          placeholder="Store Address"
          value={form.store_address}
          onChange={handleChange}
          required
        ></textarea>
        <select
          name="owner_id"
          value={form.owner_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Owner</option>
          {owners.map((owner) => (
            <option key={owner.id} value={owner.id}>
              {owner.name} ({owner.email})
            </option>
          ))}
        </select>
        <button type="submit">Add Store</button>
      </form>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}
