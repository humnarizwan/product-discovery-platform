
import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="store-header">

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <a href="#home" className="header-logo" onClick={closeMenu}>
        <div className="logo-icon">
          <ShoppingBag size={24} />
        </div>

        <div className="logo-text">
          <h2>ShopEase<span>.</span></h2>
          <small>STYLE YOUR EVERYDAY</small>
        </div>
      </a>

      <div className="header-tagline">
        ELEVATED STYLE · EVERYDAY LUXURY
      </div>

      <div
        className={`menu-overlay ${menuOpen ? 'show' : ''}`}
        onClick={closeMenu}
      ></div>

      <nav className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="drawer-heading">
          <h3>ShopEase.</h3>
          <button className="drawer-close" onClick={closeMenu}>
            &times;
          </button>
        </div>

        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#products" onClick={closeMenu}>Shop Products</a>
      </nav>

    </header>
  );
}

export default Header;
