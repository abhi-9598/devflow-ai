function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">

            <a href="#" className="footer-logo">
              <span>✦</span>
              DevFlow
            </a>

            <p>
              An AI-powered workspace for developers
              who want to understand and build better.
            </p>

          </div>


          {/* Links */}
          <div className="footer-links">

            <div className="footer-column">

              <h4>Product</h4>

              <a href="#features">
                Features
              </a>

              <a href="#product">
                Product Demo
              </a>

              <a href="#start">
                Get Started
              </a>

            </div>


            <div className="footer-column">

              <h4>Resources</h4>

              <a href="#">
                Documentation
              </a>

              <a href="#">
                GitHub
              </a>

              <a href="#">
                Support
              </a>

            </div>


            <div className="footer-column">

              <h4>Company</h4>

              <a href="#">
                About
              </a>

              <a href="#">
                Contact
              </a>

              <a href="#">
                Privacy
              </a>

            </div>

          </div>

        </div>


        <div className="footer-bottom">

          <p>
            © 2026 DevFlow. Built for developers.
          </p>

          <div className="footer-status">
            <span></span>
            All systems conceptual
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;