import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Arrow, Monogram, ThemeIcon } from "./Icons";
import ScrollToSection from "./ScrollToSection";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/?section=experience" },
  { label: "Coursework", to: "/?section=coursework" },
  { label: "Contact", to: "/?section=contact" },
];

function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const theme = dark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim();
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The switch still works when storage is disabled.
    }
  }, [dark]);

  return (
    <button className="theme-button" type="button" aria-label={`Switch to ${dark ? "light" : "dark"} mode`} onClick={() => setDark(!dark)}>
      <ThemeIcon dark={dark} />
    </button>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const current = location.pathname.startsWith("/projects")
    ? "/projects"
    : location.pathname + location.search;

  useEffect(() => setOpen(false), [location]);

  return (
    <header className="site-header wrap" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        event.currentTarget.querySelector(".menu-button").focus();
      }
    }}>
      <Link className="wordmark" to="/" aria-label="Zhengwen Tang, home">
        <Monogram />
      </Link>
      <button className="menu-button" type="button" aria-controls="main-nav" aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d={open ? "m5 5 14 14M19 5 5 19" : "M2 8h20M2 16h20"} />
        </svg>
      </button>
      <nav className="site-nav" aria-label="Main" id="main-nav" data-open={open}>
        {navigation.map(({ label, to }) => (
          <Link key={to} to={to} aria-current={current === to ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  );
}

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content").focus();
      }}>Skip to content</a>
      <Header />
      <ScrollToSection />
      <div id="main-content" tabIndex={-1}>
        <Outlet />
      </div>
      <footer className="site-footer wrap">
        <span>© {new Date().getFullYear()} Zhengwen Tang</span>
        <button type="button" onClick={() => {
          document.querySelector(".wordmark").focus();
          window.scrollTo(0, 0);
        }}>
          Back to top <Arrow direction="up" />
        </button>
      </footer>
    </div>
  );
}
