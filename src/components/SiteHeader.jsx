import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

const links = [
  ["/", "Home", "home"],
  ["/breathing", "Breathing", "breathing"],
  ["/yoga", "Yoga", "yoga"],
  ["/frequencies", "Frequencies", "frequencies"],
  ["/nature", "Nature", "nature"],
  ["/chakras", "Chakras", "chakras"],
  ["/music", "Music", "music"],
  ["/journey", "Journey", "journey"],
];

export default function SiteHeader({ activePage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(
    window.scrollY > 24 && window.matchMedia("(min-width: 901px)").matches,
  );

  useEffect(() => {
    const handleScroll = () => {
      if (window.matchMedia("(max-width: 900px)").matches) return;
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`nav${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}
      id="nav"
    >
      <div className="nav__inner">
        <Link
          to="/"
          className="brand"
          aria-label="Sōma home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand__mark">
            <svg viewBox="0 0 48 48">
              <use href="#logo-mark" />
            </svg>
          </span>
          <span className="brand__word">Sōma</span>
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {links.map(([href, label, key]) => (
            <Link
              key={href}
              to={href}
              className={activePage === key ? "is-current" : undefined}
              aria-current={activePage === key ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link to="/breathing" className="btn btn--ghost nav__cta">
          <span>Begin</span>
          <Icon id="i-arrow" />
        </Link>
        <button
          className="nav__burger"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
        </button>
      </div>
    </header>
  );
}
