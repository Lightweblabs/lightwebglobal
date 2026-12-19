import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  Linkedin,
  Instagram,
  Facebook,
} from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import { navLinks } from "../lib/data";

export default function PublicLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const legal = pathname === "/privacy" || pathname === "/terms";
  return (
    <div className="public-shell">
      <header className={`public-header ${legal ? "public-header--light" : ""}`}>
        <div className="container public-header-inner">
          <BrandLogo />
          <nav className={`public-nav ${open ? "public-nav-open" : ""}`}>
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mobile-nav-actions">
              <Link
                className="btn btn-secondary"
                to="/login"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
              <Link
                className="btn btn-primary"
                to="/register/account-type"
                onClick={() => setOpen(false)}
              >
                Register <ArrowUpRight size={15} />
              </Link>
            </div>
          </nav>
          <div className="header-actions">
            <Link className="login-link" to="/login">
              Login
            </Link>
            <Link
              className="btn btn-primary btn-small"
              to="/register/account-type"
            >
              Register <ArrowUpRight size={15} />
            </Link>
          </div>
          <button
            className="mobile-menu-button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="public-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <BrandLogo />
              <p>
                Connecting people, opportunities and ideas to create a more
                prosperous future.
              </p>
              <div className="social-links">
                <a
                  href="https://www.linkedin.com/in/victor-zion-74b8421b7?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={17} />
                </a>
                <a
                  href="https://www.instagram.com/lightweb_global"
                  aria-label="Instagram"
                >
                  <Instagram size={17} />
                </a>
                <a
                  href="https://www.facebook.com/share/1DV1esaGou/?mibextid=wwXIfr"
                  aria-label="Facebook"
                >
                  <Facebook size={17} />
                </a>
              </div>
            </div>
            <div className="footer-col">
              <h4>Explore</h4>
              <Link to="/about">About us</Link>
              <Link to="/community">Community</Link>
              <Link to="/investors">Investors</Link>
            </div>
            <div className="footer-col">
              <h4>Platforms</h4>
              <Link to="/ligap">LIGAP</Link>
              <Link to="/register/account-type">Join Lightweb</Link>
              <Link to="/login">Member login</Link>
            </div>
            <div className="footer-col">
              <h4>Information</h4>
              <Link to="/privacy">Privacy policy</Link>
              <Link to="/terms">Terms of use</Link>
              <a href="mailto:info@lightwebglobal.com">Contact us</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Lightweb Global. All rights reserved.
            </span>
            <span>People · Technology · Prosperity</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
