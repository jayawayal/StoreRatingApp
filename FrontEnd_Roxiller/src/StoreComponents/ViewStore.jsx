import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "../StoreComponents/ViewStore.module.css";

export default function ViewStore() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/ViewStore");
        if (res.data.success) {
          setStores(res.data.data);
        } else {
          setMessage("No stores found");
        }
      } catch (err) {
        console.error("Error fetching stores:", err);
        setMessage("Error fetching stores");
      } finally {
        setLoading(false);
      }
    };
    fetchStores();
  }, []);

  const submitRating = async (store_id, rating_value) => {
  try {
    const token = localStorage.getItem("token");

    
    const res = await axios.post(
      "http://localhost:3000/api/addRating",
      { store_id, rating_value },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("Token being sent:", token);
    console.log("Rating API response:", res.data);

    alert(res.data.message);
  } catch (err) {
    console.error("Error adding rating:", err);
    alert(err.response?.data?.message || "Failed to add rating");
  }
};

  if (loading) return <p className={styles.loading}>Loading stores...</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>All Stores</h2>
      {message && <p className={styles.message}>{message}</p>}
      {stores.length > 0 ? (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Store Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Owner</th>
              <th>Created</th>
              <th>Updated</th>
              <th>Rate</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((store) => (
              <tr key={store.sid}>
                <td>{store.sid}</td>
                <td>{store.store_name}</td>
                <td>{store.store_email}</td>
                <td>{store.store_address}</td>
                <td>
                  {store.owner_name
                    ? `${store.owner_name} (${store.owner_email})`
                    : "N/A"}
                </td>
                <td>{new Date(store.created_at).toLocaleString()}</td>
                <td>{new Date(store.updated_at).toLocaleString()}</td>
                <td>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    placeholder="1-5"
                    onChange={(e) => (store.tempRating = e.target.value)}
                  />
                  <button
                        onClick={() => {
                    if (!store.tempRating || store.tempRating < 1 || store.tempRating > 5) {
                        alert("Please enter a rating between 1 and 5");
                    return;
                    }
                        submitRating(store.sid, store.tempRating);
                    }}
                    >
                      Submit
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className={styles.noData}>No stores available</p>
      )}
    </div>
  );
}
