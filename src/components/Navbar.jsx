import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="nav-container">

        <a href="#" className="logo">
          <span className="logo-icon">✦</span>
          DevFlow
        </a>

        {/* Desktop navigation */}
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#workflow">Workflow</a>
          <a href="#product">Product</a>
        </div>

        <div className="nav-actions">
          <a href="#" className="signin">
            Sign in
          </a>

          <a href="#start" className="nav-button">
            Start Building
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="mobile-nav">

          <a
            href="#features"
            onClick={() => setMenuOpen(false)}
          >
            Features
          </a>

          <a
            href="#workflow"
            onClick={() => setMenuOpen(false)}
          >
            Workflow
          </a>

          <a
            href="#product"
            onClick={() => setMenuOpen(false)}
          >
            Product
          </a>

          <a
            href="#"
            onClick={() => setMenuOpen(false)}
          >
            Sign in
          </a>

          <a
            href="#start"
            className="mobile-start"
            onClick={() => setMenuOpen(false)}
          >
            Start Building
          </a>

        </div>
      )}

    </nav>
  );
}

export default Navbar;