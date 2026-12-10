"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang, T } from "./Lang";

const menu = [
  ["/", "Beranda", "Home"],
  ["/about", "Tentang", "About"],
  ["/projects", "Proyek", "Projects"],
  ["/certificates", "Sertifikat", "Certificates"],
  ["https://github.com/rifaldibayu12", "GitHub", "GitHub"],
  ["/resume", "Resume", "Resume"],
];

const languages = ["en", "id"] as const;

export default function Navbar() {
  const path = usePathname();
  const { lang, setLang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav">
        <Link href="/" className="logo" onClick={closeMenu}>
          <i>RB</i>
          <span>
            Rifaldi Bayu Ambara
            <small>WEB DEVELOPER &amp; IT ENTHUSIAST</small>
          </span>
        </Link>

        <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
          <div className="nav-links">
            {menu.map(([href, id, en]) => (
              <Link
                key={href}
                href={href}
                className={path === href ? "active" : ""}
                onClick={closeMenu}
              >
                <T id={id} en={en} />
              </Link>
            ))}
          </div>

          <div className="nav-actions">
            <div className="switch">
              {languages.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={lang === l ? "on" : ""}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <Link href="/#contact" className="btn" onClick={closeMenu}>
              <T id="Mari bicara" en="Let's talk" /> ↗
            </Link>
          </div>
        </div>

        <button
          type="button"
          className={`hamburger ${menuOpen ? "is-open" : ""}`}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}
