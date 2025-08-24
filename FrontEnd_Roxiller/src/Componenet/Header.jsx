import React from "react";
import { Navbar, Container, Image, Button } from "react-bootstrap";
import styles from "./Header.module.css";

function Header({ role, onLogout }) {
  // role "ADMIN", "USER", "OWNER"
  let roleTitle = "";
  if (role === "ADMIN") roleTitle = "Admin Dashboard";
  else if (role === "USER") roleTitle = "User Dashboard";
  else if (role === "OWNER") roleTitle = "Store Owner Dashboard";

  return (
    <Navbar className={styles.headerNavbar}>
      <Container fluid className={styles.headerContainer}>
        <Navbar.Brand className={styles.headerBrand}>
          <Image
            src="/public/LOGO01.png"
            roundedCircle
            className={styles.headerLogo}
            alt="Logo"
          />
          <span className={styles.headerTitle}>Store Rating System</span>
          <span className={styles.headerRole}>{roleTitle}</span>
        </Navbar.Brand>
        <Button
          variant="outline-light"
          className={styles.headerLogout}
          onClick={onLogout}
        >
          Logout
        </Button>
      </Container>
    </Navbar>
  );
}

export default Header;
