import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <header className="site-header border-bottom">
        <nav className="navbar navbar-expand-md">
          <div className="container py-3">
            <NavLink className="navbar-brand d-flex align-items-center gap-3" to="/">
              <span className="logo-mark">GS</span>
              <span className="logo-text">Golden Spoon Bistro</span>
            </NavLink>

            <button
              className={`navbar-toggler hamburger-button ${isMenuOpen ? "is-open" : ""}`}
              type="button"
              onClick={() => setIsMenuOpen((current) => !current)}
              aria-controls="site-nav"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
            >
              <span className="hamburger-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>

            <div
              className={`navbar-collapse justify-content-end ${isMenuOpen ? "mobile-nav-open" : "mobile-nav-closed"}`}
              id="site-nav"
            >
              <div className="navbar-nav gap-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `nav-link rounded-pill px-3 py-2 fw-semibold ${isActive ? "active nav-pill-active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="site-footer py-5 mt-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <h3 className="section-title-sm">Golden Spoon Bistro</h3>
              <p className="mb-0">128 Harbor Rd, Port Washington, NY 11050, USA</p>
            </div>
            <div className="col-md-4">
              <h3 className="section-title-sm">Business Hours</h3>
              <p className="mb-1">Monday - Thursday: 11:00 AM - 9:00 PM</p>
              <p className="mb-1">Friday - Saturday: 11:00 AM - 10:30 PM</p>
              <p className="mb-0">Sunday: 10:00 AM - 8:00 PM</p>
            </div>
            <div className="col-md-4">
              <h3 className="section-title-sm">Follow Us</h3>
              <div className="d-flex gap-3 flex-wrap">
                <a href="https://www.facebook.com" rel="noreferrer" target="_blank">
                  Facebook
                </a>
                <a href="https://www.instagram.com" rel="noreferrer" target="_blank">
                  Instagram
                </a>
                <a href="https://www.twitter.com" rel="noreferrer" target="_blank">
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
