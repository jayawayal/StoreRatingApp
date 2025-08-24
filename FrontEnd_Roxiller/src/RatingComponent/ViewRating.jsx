import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "../RatingComponent/Viewrating.module.css";
import { useParams } from "react-router-dom"; 

export default function ViewRatings() {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  
  const { store_id } = useParams();

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        let url = "http://localhost:3000/api/viewRatings";

        
        if (store_id) {
          url = `http://localhost:3000/api/viewRatings/${store_id}`;
        }

        const res = await axios.get(url);

        if (res.data.success) {
          setRatings(res.data.data);
        } else {
          setMessage("No ratings found");
        }
      } catch (err) {
        console.error("Error fetching ratings:", err);
        setMessage("Error fetching ratings");
      } finally {
        setLoading(false);
      }
    };
    fetchRatings();
  }, [store_id]);

  if (loading) return <p className={styles.loading}>Loading ratings...</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        {store_id ? `Ratings for Store #${store_id}` : "All Ratings"}
      </h2>

      {message && <p className={styles.message}>{message}</p>}

      {ratings.length > 0 ? (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Store</th>
              <th>User</th>
              <th>Email</th>
              <th>Rating</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
  {ratings.map((r) => (
    <tr key={r.rid}>
      <td>{r.rid}</td>
      <td>{r.store_name}</td>
      <td>{r.user_name}</td>
      <td>{r.user_email}</td>
      <td>⭐ {r.rating_value}</td>
      <td>{new Date(r.created_at).toLocaleString()}</td>
    </tr>
  ))}
</tbody>
        </table>
      ) : (
        <p className={styles.noData}>No ratings available</p>
      )}
    </div>
  );
}
