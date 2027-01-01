import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "./ui";

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="DRUAXIS home">
      <img className="brand-logo" src="/dru_logo.png" alt="" width="210" height="62" />
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  function closeNavigation() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Brand />
        <button className="mobile-menu" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          <div className="nav-primary-links">
            <NavLink to="/services" end onClick={closeNavigation} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Platform</NavLink>
            <NavLink to="/workflow" end onClick={closeNavigation} className={() => pathname === "/workflow" && hash !== "#process" ? "nav-link active" : "nav-link"}>Workflow</NavLink>
            <NavLink to="/case-studies" end onClick={closeNavigation} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Results</NavLink>
            <NavLink to="/contact" end onClick={closeNavigation} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Get Started</NavLink>
            <NavLink to="/about" end onClick={closeNavigation} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Company</NavLink>
          </div>
          <div className="nav-actions">
            <NavLink to="/workflow#process" onClick={closeNavigation} className={() => pathname === "/workflow" && hash === "#process" ? "nav-how-link active" : "nav-how-link"}>How It Works</NavLink>
            <Button to="/contact" className="nav-demo-cta" onClick={closeNavigation}>Book A Demo</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Brand />
          <p>Thoughtful analytics for decisions that move your business forward.</p>
          <a className="footer-email" href="mailto:hello@druaxis.com">hello@druaxis.com <ArrowUpRight size={14} /></a>
        </div>
        <div className="footer-column"><h3>Explore</h3><Link to="/about">About us</Link><Link to="/services">All solutions</Link><Link to="/workflow">How it works</Link><Link to="/industries">Industries</Link><Link to="/case-studies">Case studies</Link></div>
        <div className="footer-column"><h3>Platform</h3><Link to="/services">Business intelligence</Link><Link to="/services">Product intelligence</Link><Link to="/industries">Inventory intelligence</Link><Link to="/industries">Operations</Link></div>
        <div className="footer-note"><span className="footer-dot" /><p>Good decisions begin with a better question.</p><Button to="/contact" variant="secondary">Start a conversation</Button></div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DRUAXIS. All rights reserved.</span>
        <div><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms & conditions</Link></div>
        <span>Data into decisions.</span>
      </div>
    </footer>
  );
}

export function Layout() {
  const isHome = useLocation().pathname === "/";
  return <div className={isHome ? "site-shell home-shell" : "site-shell"}><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content"><Outlet /></main><Footer /></div>;
}
