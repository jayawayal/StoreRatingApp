// frontend/src/pages/user/UserDashboard.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "../UserComponent/userdashbord.module.css";

export default function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [myRatings, setMyRatings] = useState([]);
  const [loadingStores, setLoadingStores] = useState(true);
  const [loadingRatings, setLoadingRatings] = useState(true);
  const [rating, setRating] = useState({});
  const [search, setSearch] = useState("");

  // profile states
  const [profile, setProfile] = useState({ name: "", email: "", address: "" });
  const [loadingProfile, setLoadingProfile] = useState(true);

  // password change states
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const user_id = localStorage.getItem("user_id");
  const token = localStorage.getItem("token");

  // fetch stores
  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/ViewStore");
        if (res.data.success) setStores(res.data.data);
      } catch (err) {
        console.error("Error fetching stores:", err);
      } finally {
        setLoadingStores(false);
      }
    };
    fetchStores();
  }, []);

  const filteredStores = stores.filter(
    (store) =>
      store.store_name.toLowerCase().includes(search.toLowerCase()) ||
      store.store_address.toLowerCase().includes(search.toLowerCase())
  );


  useEffect(() => {
    const fetchMyRatings = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/viewRatings`);
        if (res.data.success) {
          const mine = res.data.data.filter((r) => r.user_id == user_id);
          setMyRatings(mine);

          const ratingMap = {};
          mine.forEach((r) => {
            ratingMap[r.store_id] = r.rating_value;
          });
          setRating(ratingMap);
        }
      } catch (err) {
        console.error("Error fetching ratings:", err);
      } finally {
        setLoadingRatings(false);
      }
    };
    fetchMyRatings();
  }, [user_id]);


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/viewUser?role=USER`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.success) {
          const me = res.data.data.find((u) => u.id == user_id);
          if (me) setProfile({ name: me.name, email: me.email, address: me.address });
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoadingProfile(false);
      }
    };
    fetchProfile();
  }, [token, user_id]);


  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        "http://localhost:3000/api/updateProfile",
        profile,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        alert("Profile updated successfully!");
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      alert(err.response?.data?.message || "Failed to update profile");
    }
  };


  const handleRating = async (store_id, rating_value) => {
    setRating((prev) => ({ ...prev, [store_id]: rating_value }));
    try {
      await axios.post(
        "http://localhost:3000/api/addRating",
        { store_id, rating_value },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const res = await axios.get(`http://localhost:3000/api/viewRatings`);
      if (res.data.success) {
        const mine = res.data.data.filter((r) => r.user_id == user_id);
        setMyRatings(mine);
      }
    } catch (err) {
      console.error(" Error adding rating:", err);
      alert(err.response?.data?.message || "Failed to submit rating");
    }
  };


  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("❌ New password and confirm password do not match");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:3000/api/updatePassword",
        { oldPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        alert("Password updated successfully!");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      console.error(" Error updating password:", err);
      alert(err.response?.data?.message || "Failed to update password");
    }
  };

  return (
    <div className={styles.container}>
      <h2>👤 My Profile</h2>
      {loadingProfile ? (
        <p>Loading profile...</p>
      ) : (
        <form onSubmit={handleProfileUpdate} className={styles.profileForm}>
          <input
            type="text"
            placeholder="Full Name"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Address"
            value={profile.address}
            onChange={(e) => setProfile({ ...profile, address: e.target.value })}
          />
          <button type="submit">Update Profile</button>
        </form>
      )}

      <h2>Browse & Rate Stores</h2>
      <input
        type="text"
        placeholder="Search by name or address..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.searchBox}
      />

      {loadingStores ? (
        <p>Loading stores...</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Store Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Rate Store</th>
            </tr>
          </thead>
          <tbody>
            {filteredStores.length === 0 ? (
              <tr>
                <td colSpan="4">No stores found.</td>
              </tr>
            ) : (
              filteredStores.map((store) => (
                <tr key={store.sid}>
                  <td>{store.store_name}</td>
                  <td>{store.store_email}</td>
                  <td>{store.store_address}</td>
                  <td>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={
                          rating[store.sid] >= star
                            ? styles.starSelected
                            : styles.star
                        }
                        onClick={() => handleRating(store.sid, star)}
                      >
                        ⭐
                      </span>
                    ))}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      <h2 className={styles.sectionTitle}> My Ratings</h2>
      {loadingRatings ? (
        <p>Loading my ratings...</p>
      ) : myRatings.length === 0 ? (
        <p>You haven't rated any stores yet.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Store</th>
              <th>Your Rating</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {myRatings.map((r) => (
              <tr key={r.rid}>
                <td>{r.store_name}</td>
                <td>⭐ {r.rating_value}</td>
                <td>{new Date(r.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2 className={styles.sectionTitle}>Change Password</h2>
      <form onSubmit={handlePasswordChange} className={styles.passwordForm}>
        <input
          type="password"
          placeholder="Old Password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <button type="submit">Update Password</button>
      </form>
    </div>
  );
}
