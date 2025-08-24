import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import UserSignup from "./userSignup"; 
import "./Login.css";  

export default function Login({ onClose, setToken, setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showSignup, setShowSignup] = useState(false);
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/login", {
        email,
        password,
      });

     
      console.log("====== LOGIN RESPONSE START ======");
      console.log("Raw response:", response);
      console.log("Response data:", response.data);
      console.log("Keys in response.data:", Object.keys(response.data));
      console.log("====== LOGIN RESPONSE END ======");

      const { token, role, user_id } = response.data;

     
      localStorage.setItem("token", token);
      localStorage.setItem("role", role?.toLowerCase() || "");
      localStorage.setItem("user_id", user_id);

     
      console.log("Stored user_id in localStorage:", localStorage.getItem("user_id"));

      setToken(token);
      setRole(role?.toLowerCase() || "");
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      
      if (!localStorage.getItem("user_id")) {
        setError("Login failed: user_id not stored.");
        return;
      }

      onClose();

      if (role?.toLowerCase() === "admin") navigate("/admin/dashboard");
      else if (role?.toLowerCase() === "user") navigate("/user/dashboard");
      else if (role?.toLowerCase() === "owner") navigate("/owner/dashboard");

    } catch (err) {
      console.error("Login error full object:", err);
      setError(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <button className="modal-close-btn" onClick={onClose}>
          &times;
        </button>

        {showSignup ? (
          <UserSignup onClose={() => setShowSignup(false)} />
        ) : (
          <>
            <h2 className="modal-title">Login</h2>
            <form onSubmit={handleLoginSubmit}>
              <input
                className="modal-input"
                type="email"
                name="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                className="modal-input"
                type="password"
                name="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="submit"
                className="modal-submit-btn btn btn-primary"
              >
                Login
              </button>
              {error && <div className="modal-error">{error}</div>}
            </form>

            <div
              className="modal-register-text"
              onClick={() => setShowSignup(true)}
            >
              Don’t have an account? Register here
            </div>
          </>
        )}
      </div>
    </div>
  );
}
