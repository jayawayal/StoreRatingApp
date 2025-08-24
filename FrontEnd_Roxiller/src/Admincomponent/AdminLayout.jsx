import React from "react";
import Sidebar from "../Admincomponent/AdminSidebar";
import Header from "../Componenet/Header";
import styles from "../Admincomponent/AdminLayout.module.css";

export default function AdminLayout({ children, role, onLogout }) {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.main}>
        <Header role={role} onLogout={onLogout} />
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
