import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Login from "./Login";   
import "./navbar.css";

export default function Navbar({ setToken, setRole }) {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const navigate = useNavigate();

  
  const toggleLoginForm = () => {
    setShowLoginForm((prev) => !prev);
  };

  
  const handleLoginSuccess = (role) => {
    if (role === "admin") {
      navigate("/admin/dashboard");
    } else if (role === "user") {
      navigate("/user/dashboard");
    } else if (role === "owner") {
      navigate("/owner/dashboard");
    }
    setShowLoginForm(false); 
  };

  return (
    <>
      
      <nav className="navbar-wrapper navbar navbar-expand-lg">
        <div className="container-fluid navbar-container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img
              src="/public/LOGO01.png"   
              alt="Logo"
              className="navbar-logo"
            />
            <span className="navbar-title ms-2">Store Rating System</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >

            <div className="navbar-buttons">
              
              <button
                className="btn btn-outline-primary ms-lg-3 mt-3 mt-lg-0"
                onClick={toggleLoginForm}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </nav>

     
      {showLoginForm && (
        <Login
          onClose={toggleLoginForm}
          setToken={setToken}
          setRole={setRole}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}
