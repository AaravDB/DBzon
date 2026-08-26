import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SellerDashboard from "./pages/SellerDashboard";
import Orders from "./pages/Orders";

import { logout, isLoggedIn, getRole } from "./services/auth";
import SellerRoute from "./components/SellerRoute";
import UserRoute from "./components/UserRoute";
import HomeRedirect from "./components/HomeRedirect";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  useEffect(() => {
    setLoggedIn(isLoggedIn());
    setRole(getRole());
  }, []);

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
    setRole(null);
  };

  // 🔑 callback passed to Login
  const onAuth = () => {
    setLoggedIn(true);
    setRole(getRole());
  };

  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: 20, padding: 10 }}>
        {loggedIn && role === "USER" && <Link to="/">Home</Link>}
        {loggedIn && role === "USER" && <Link to="/cart">Cart</Link>}
        {loggedIn && role === "USER" && <Link to="/orders">My Orders</Link>}

        {loggedIn && role === "SELLER" && (
          <Link to="/seller">Seller Dashboard</Link>
        )}

        {!loggedIn && <Link to="/login">Login</Link>}
        {!loggedIn && <Link to="/register">Register</Link>}

        {loggedIn && (
          <button onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>

      <Routes>
        {/* Redirect root based on role */}
        <Route path="/" element={<HomeRedirect />} />

        {/* Public auth routes */}
        <Route path="/login" element={<Login onAuth={onAuth} />} />
        <Route path="/register" element={<Register />} />

        {/* User-only routes */}
        <Route
          path="/home"
          element={
            <UserRoute>
              <Home />
            </UserRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <UserRoute>
              <Cart />
            </UserRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <UserRoute>
              <Orders />
            </UserRoute>
          }
        />

        {/* Seller-only route */}
        <Route
          path="/seller"
          element={
            <SellerRoute>
              <SellerDashboard />
            </SellerRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
