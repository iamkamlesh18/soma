import React from "react";
import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Link to="/" className="brand">
            <span className="brand__mark">
              <svg viewBox="0 0 48 48">
                <use href="#logo-mark" />
              </svg>
            </span>
            <span className="brand__word">Sōma</span>
          </Link>
          <p>Made slowly, for people who are tired of being rushed.</p>
        </div>
        <nav className="footer__cols" aria-label="Footer">
          <div>
            <h4>Practice</h4>
            <Link to="/breathing">Breathing</Link>
            <Link to="/yoga">Yoga</Link>
            <Link to="/nature">Nature sounds</Link>
            <Link to="/breathing#pranayama">Pranayama</Link>
            <Link to="/chakras">Chakra meditation</Link>
            <Link to="/journey">Your journey</Link>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/frequencies">Frequencies</Link>
            <Link to="/nature">Nature sounds</Link>
            <Link to="/yoga#surya-namaskar">Surya Namaskar</Link>
            <Link to="/music">Music</Link>
          </div>
          <div>
            <h4>Elsewhere</h4>
            <Link to="/">Home</Link>
            <Link to="/#voices">Voices</Link>
            <Link to="/#about">About</Link>
          </div>
        </nav>
      </div>
      <div className="footer__credits">
        Ambient track:{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:Spiritual_Ambient_by_MusicLFiles.ogg"
          target="_blank"
          rel="noopener noreferrer"
        >
          “Spiritual Ambient”
        </a>{" "}
        by{" "}
        <a
          href="https://commons.wikimedia.org/wiki/Category:Files_by_MusicLFiles"
          target="_blank"
          rel="noopener noreferrer"
        >
          MusicLFiles
        </a>
        , licensed under{" "}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
        >
          CC BY 4.0
        </a>
        . Changes: looped and volume-adjusted for background listening.
      </div>
      <div className="footer__base">
        <span>
          © <span id="year" /> Sōma — breathe well.
        </span>
        <span>Local-only practice log · no shared analytics</span>
      </div>
    </footer>
  );
}
