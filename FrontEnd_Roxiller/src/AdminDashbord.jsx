import React from "react";
import AdminLayout from "./Admincomponent/AdminLayout";
import TopStore from "./StoreComponents/TopStore";

export default function AdminDashboard({ role, onLogout }) {
  return (
    <div
      style={{
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "'Roboto', Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          background: "#ffffff",
          borderRadius: "12px",
          padding: "25px 30px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
        }}
      >
        <h1
          style={{
            color: "#2c3e50",
            fontSize: "2rem",
            fontWeight: "600",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          Welcome, <span style={{ color: "#1abc9c" }}>Admin</span>
        </h1>

        <TopStore />
      </div>
    </div>
  );
}

