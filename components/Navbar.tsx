"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang, T } from "./Lang";

const EMAIL = "rifaldi.bayu12@gmail.com";

const menu = [
  ["/", "Beranda", "Home"],
  ["/about", "Tentang", "About"],
  ["/projects", "Proyek", "Projects"],
  ["/certificates", "Sertifikat", "Certificates"],
  ["/github", "GitHub", "GitHub"],
  ["/resume", "Resume", "Resume"],
] as const;

const languages = ["en", "id"] as const;

export default function Navbar() {
  const path = usePathname();
  const { lang, setLang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // Tutup menu dengan tombol Escape
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Link langsung ke jendela tulis email di Gmail
  const subject = lang === "id" ? "Halo Rifaldi" : "Hello Rifaldi";
  const gmailLink =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${EMAIL}&su=${encodeURIComponent(subject)}`;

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
                aria-current={path === href ? "page" : undefined}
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
                  type="button"
                  className={lang === l ? "on" : ""}
                  aria-pressed={lang === l}
                  onClick={() => setLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <a
              href={gmailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              onClick={closeMenu}
            >
              <T id="Mari bicara" en="Let's talk" />
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
            </a>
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
