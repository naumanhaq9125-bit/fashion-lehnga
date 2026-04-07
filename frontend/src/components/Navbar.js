import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { HiMenu, HiX } from "react-icons/hi";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path ? "active-menu" : "";

  if (!user) return null;

  return (
    <header className="site-header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            Premium Bridal Lehnga Collection — Fashion House
          </div>
          <div className="top-bar-right">
            <span className="top-bar-user">Welcome, {user.name}</span>
            <span className="top-bar-role">{user.role}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`main-nav ${scrolled ? "nav-fixed" : ""}`}>
        <div className="container nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <span className="logo-text">Fashion House</span>
          </Link>

          {/* Desktop Menu */}
          <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
            <ul className="nav-links">
              {user.role === "admin" ? (
                <>
                  <li><Link to="/admin" className={isActive("/admin")} onClick={() => setMenuOpen(false)}>Dashboard</Link></li>
                  <li><Link to="/admin/products" className={isActive("/admin/products")} onClick={() => setMenuOpen(false)}>Products</Link></li>
                  <li><Link to="/admin/orders" className={isActive("/admin/orders")} onClick={() => setMenuOpen(false)}>Orders</Link></li>
                  <li><Link to="/admin/design-requests" className={isActive("/admin/design-requests")} onClick={() => setMenuOpen(false)}>Design Requests</Link></li>
                  <li><Link to="/admin/vendors" className={isActive("/admin/vendors")} onClick={() => setMenuOpen(false)}>Vendors</Link></li>
                  <li><Link to="/admin/purchase-orders" className={isActive("/admin/purchase-orders")} onClick={() => setMenuOpen(false)}>Purchase Orders</Link></li>
                </>
              ) : (
                <>
                  <li><Link to="/" className={isActive("/")} onClick={() => setMenuOpen(false)}>Home</Link></li>
                  <li><Link to="/category/ready-made/fabrics" onClick={() => setMenuOpen(false)}>Ready-Made</Link></li>
                  <li><Link to="/category/customized/fabrics" onClick={() => setMenuOpen(false)}>Customized</Link></li>
                  <li><Link to="/design-from-picture" className={isActive("/design-from-picture")} onClick={() => setMenuOpen(false)}>Upload Design</Link></li>
                  <li><Link to="/my-orders" className={isActive("/my-orders")} onClick={() => setMenuOpen(false)}>My Orders</Link></li>
                </>
              )}
            </ul>
          </div>

          {/* Right actions */}
          <div className="nav-actions">
            <div className="nav-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <button className="nav-logout-btn" onClick={handleLogout}>
              Logout
            </button>
            <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
