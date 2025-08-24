import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "../OwnerComponet/Owner.module.css";
import { useNavigate } from "react-router-dom";

function OwnerDashboard() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [owner, setOwner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dashboardRes = await axios.get("http://localhost:3000/api/owner/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStores(dashboardRes.data.stores || []);
        setRatings(dashboardRes.data.ratings || []);

        const profileRes = await axios.get("http://localhost:3000/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOwner(profileRes.data.data || null);

        localStorage.removeItem("profileUpdated"); // clear flag after fetching
      } catch (err) {
        console.error("Error fetching dashboard:", err);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    const interval = setInterval(() => {
      if (localStorage.getItem("profileUpdated") === "true") {
        fetchData();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [token]);

  if (loading) return <p className={styles.loading}>Loading dashboard...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.ownerDashboard}>
      <h2 className={styles.heading}>Owner Dashboard</h2>

      {owner && (
        <div className={styles.ownerInfo}>
          <h3>Owner Information</h3>
          <p>
            <strong>Name:</strong> {owner.name}
          </p>
          <p>
            <strong>Email:</strong> {owner.email}
          </p>
          <p>
            <strong>Address:</strong> {owner.address}
          </p>
          <button
            className={styles.editBtn}
            onClick={() => navigate("/owner/profile")}
          >
            Edit Profile
          </button>
        </div>
      )}

      <div className={styles.storeCards}>
        {stores.length > 0 ? (
          stores.map((store) => (
            <div key={store.sid} className={styles.storeCard}>
              <h3>{store.store_name}</h3>
              <p>{store.store_address}</p>
              <p className={styles.rating}>
                ⭐ Average Rating: {store.avg_rating || "N/A"}
              </p>
              <p>Total Ratings: {store.total_ratings || 0}</p>
            </div>
          ))
        ) : (
          <p>No stores found</p>
        )}
      </div>

      <h3>User Ratings</h3>
      <table className={styles.ratingsTable}>
        <thead>
          <tr>
            <th>User Name</th>
            <th>Email</th>
            <th>Store</th>
            <th>Rating</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {ratings.length > 0 ? (
            ratings.map((r) => (
              <tr key={r.rid}>
                <td>{r.user_name}</td>
                <td>{r.user_email}</td>
                <td>{r.store_name}</td>
                <td>{r.rating_value}</td>
                <td>{new Date(r.created_at).toLocaleString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className={styles.noRatings}>
                No ratings yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default OwnerDashboard;
