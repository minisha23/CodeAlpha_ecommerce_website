import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { useTheme } from "../contexts/ThemeContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { darkMode, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={closeMobile}>
          Shop<span>Hub</span>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${mobileOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={closeMobile}>
            Home
          </NavLink>
          {user && (
            <>
              <NavLink to="/my-orders" onClick={closeMobile}>
                My Orders
              </NavLink>
              <NavLink to="/wishlist" onClick={closeMobile}>
                Wishlist
              </NavLink>
              <NavLink to="/profile" onClick={closeMobile}>
                Profile
              </NavLink>
            </>
          )}
          {user?.role === "ADMIN" && (
            <NavLink to="/admin" onClick={closeMobile}>
              Admin
            </NavLink>
          )}
        </nav>

        <div className={`nav-actions ${mobileOpen ? "open" : ""}`}>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {user && (
            <Link to="/wishlist" className="wishlist-link" onClick={closeMobile}>
              ♥
              {wishlistCount > 0 && (
                <span className="cart-badge">{wishlistCount}</span>
              )}
            </Link>
          )}

          <Link to="/cart" className="cart-link" onClick={closeMobile}>
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {user ? (
            <div className="user-menu">
              <span className="user-greeting">Hi, {user.name.split(" ")[0]}</span>
              <button className="btn btn-outline btn-sm" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="btn btn-outline btn-sm" onClick={closeMobile}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={closeMobile}>
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
