import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";


import { Store, Star, ListOrdered, Mail } from "lucide-react";

import styles from "../StoreComponents/TopStore.module.css";

export default function TopStores() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopStores = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/topStores");
        if (res.data.success) {
          setStores(res.data.data);
        }
      } catch (err) {
        console.error(" Error fetching top stores:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTopStores();
  }, []);

  if (loading) return <p>Loading Top Stores...</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        <Star size={22} color="#1abc9c" style={{ marginRight: "8px" }} />
       Top Rated Stores
      </h2>

    
      <table className={styles.table}>
        <thead>
          <tr>
            <th>
              <ListOrdered size={18} color="#1abc9c" />
              Rank
            </th>
            <th>
              <Store size={18} color="#1abc9c" />
              Store Name
            </th>
            <th>
              <Mail size={18} color="#1abc9c" />
              Email
            </th>
            <th>
              <Star size={18} color="#f39c12" />
              Avg Rating
            </th>
            <th>Total Ratings</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store, idx) => (
            <tr key={store.sid}>
              <td>{idx + 1}</td>
              <td>{store.store_name}</td>
              <td>{store.store_email}</td>
              <td> {Number(store.avg_rating).toFixed(1)}</td>
              <td>{store.total_ratings}</td>
            </tr>
          ))}
        </tbody>
      </table>

    
      <div className={styles.chart}>
        <h3> Average Ratings</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={stores}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="store_name" />
            <YAxis domain={[0, 5]} />
            <Tooltip />
            <Legend />
            <Bar dataKey="avg_rating" fill="#1abc9c" name="Avg Rating" />
            <Bar dataKey="total_ratings" fill="#3498db" name="Total Ratings" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
