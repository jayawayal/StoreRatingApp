import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./Componenet/Header";
import Navbar from "./Componenet/Navbar";


import AdminLayout from "./Admincomponent/AdminLayout";
import AdminDashboard from "./AdminDashbord"; 
import AddUser from "./UserComponent/AddUser";
import ViewUser from "./UserComponent/ViewUser";
import AddStore from "./StoreComponents/Addstore";
import ViewStore from "./StoreComponents/ViewStore";
import ViewRating from "./RatingComponent/ViewRating";


import UserDashbord from "./UserComponent/UserDashbord";
import UserProfile from "./UserComponent/UserProfile";


import OwnerDashboard from "./OwnerComponet/OwnerDashbord";
import OwnerProfile from "./OwnerComponet/OwnerPfofile";

const Home = () => <h2>Welcome to Store Rating System</h2>;

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || "");

  useEffect(() => {
    if (!token) {
      setRole("");
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user_id");
    setToken("");
    setRole("");
  };

  return (
    <Router>
      {!token && <Navbar setToken={setToken} setRole={setRole} />}

      <Routes>
        {!token && <Route path="/" element={<Home />} />}

       
        {token && role === "admin" && (
          <>
            <Route
              path="/admin/dashboard"
              element={
                <AdminLayout role={role.toUpperCase()} onLogout={handleLogout}>
                  <AdminDashboard />
                </AdminLayout>
              }
            />
            <Route
              path="/admin/users/add"
              element={
                <AdminLayout role={role.toUpperCase()} onLogout={handleLogout}>
                  <AddUser />
                </AdminLayout>
              }
            />
            <Route
              path="/admin/viewUser"
              element={
                <AdminLayout role={role.toUpperCase()} onLogout={handleLogout}>
                  <ViewUser />
                </AdminLayout>
              }
            />
            <Route
              path="/admin/stores/add"
              element={
                <AdminLayout role={role.toUpperCase()} onLogout={handleLogout}>
                  <AddStore />
                </AdminLayout>
              }
            />
            <Route
              path="/admin/viewStore"
              element={
                <AdminLayout role={role.toUpperCase()} onLogout={handleLogout}>
                  <ViewStore />
                </AdminLayout>
              }
            />
            <Route
              path="/admin/ratings"
              element={
                <AdminLayout role={role.toUpperCase()} onLogout={handleLogout}>
                  <ViewRating />
                </AdminLayout>
              }
            />
          </>
        )}

        
        {token && role === "user" && (
          <>
            <Route
              path="/user/dashboard"
              element={
                <>
                  <Header role={role.toUpperCase()} onLogout={handleLogout} />
                  <UserDashbord />
                </>
              }
            />
            <Route
              path="/user/profile"
              element={
                <>
                  <Header role={role.toUpperCase()} onLogout={handleLogout} />
                  <UserProfile />
                </>
              }
            />
          </>
        )}

        
        {token && role === "owner" && (
          <>
            <Route
              path="/owner/dashboard"
              element={
                <>
                  <Header role={role.toUpperCase()} onLogout={handleLogout} />
                  <OwnerDashboard />
                </>
              }
            />
            <Route
              path="/owner/profile"
              element={
                <>
                  <Header role={role.toUpperCase()} onLogout={handleLogout} />
                  <OwnerProfile />
                </>
              }
            />
          </>
        )}

        
        <Route
          path="*"
          element={
            token ? (
              <Navigate to={`/${role}/dashboard`} replace />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
