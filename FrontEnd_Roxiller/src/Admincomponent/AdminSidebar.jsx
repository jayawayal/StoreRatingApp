import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserPlus,
  FaStore,
  FaPlusSquare,
  FaStar,
  FaChevronDown,
  FaChevronRight
} from "react-icons/fa";
import styles from "./Adminsidebar.module.css";

export default function Sidebar() {
  // state for dropdowns
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div className={styles.sidebar}>
      <h2 className={styles.logo}>Admin</h2>
      <ul>
       
        <li>
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            <FaTachometerAlt className={styles.icon} /> Dashboard
          </NavLink>
        </li>

        
        <li className={styles.sectionHeader} onClick={() => toggleMenu("users")}>
          <FaUsers className={styles.icon} /> Users
          {openMenu === "users" ? (
            <FaChevronDown className={styles.arrow} />
          ) : (
            <FaChevronRight className={styles.arrow} />
          )}
        </li>
        {openMenu === "users" && (
          <ul className={styles.subMenu}>
            <li>
              <NavLink
                to="/admin/users/add"
                className={({ isActive }) => (isActive ? styles.active : "")}
              >
                <FaUserPlus className={styles.icon} /> Add User
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/viewUser"
                className={({ isActive }) => (isActive ? styles.active : "")}
              >
                <FaUsers className={styles.icon} /> View Users
              </NavLink>
            </li>
          </ul>
        )}

       
        <li className={styles.sectionHeader} onClick={() => toggleMenu("stores")}>
          <FaStore className={styles.icon} /> Stores
          {openMenu === "stores" ? (
            <FaChevronDown className={styles.arrow} />
          ) : (
            <FaChevronRight className={styles.arrow} />
          )}
        </li>
        {openMenu === "stores" && (
          <ul className={styles.subMenu}>
            <li>
              <NavLink
                to="/admin/stores/add"
                className={({ isActive }) => (isActive ? styles.active : "")}
              >
                <FaPlusSquare className={styles.icon} /> Add Store
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/viewStore"
                className={({ isActive }) => (isActive ? styles.active : "")}
              >
                <FaStore className={styles.icon} /> View Stores
              </NavLink>
            </li>
          </ul>
        )}

       
        <li className={styles.sectionHeader} onClick={() => toggleMenu("ratings")}>
          <FaStar className={styles.icon} /> Ratings
          {openMenu === "ratings" ? (
            <FaChevronDown className={styles.arrow} />
          ) : (
            <FaChevronRight className={styles.arrow} />
          )}
        </li>
        {openMenu === "ratings" && (
          <ul className={styles.subMenu}>
            <li>
              <NavLink
                to="/admin/ratings"
                className={({ isActive }) => (isActive ? styles.active : "")}
              >
                <FaStar className={styles.icon} /> View Ratings
              </NavLink>
            </li>
          </ul>
        )}
      </ul>
    </div>
  );
}
