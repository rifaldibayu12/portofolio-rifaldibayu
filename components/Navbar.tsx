"use client";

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

  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          <i>RB</i>
          <span>
            Rifaldi Bayu Ambara
            <small>WEB DEVELOPER &amp; IT ENTHUSIAST</small>
          </span>
        </Link>

        {menu.map(([href, id, en]) => (
          <Link
            key={href}
            href={href}
            className={path === href ? "active" : ""}
          >
            <T id={id} en={en} />
          </Link>
        ))}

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

        <Link href="/#contact" className="btn">
          <T id="Mari bicara" en="Let’s talk" /> ↗
        </Link>
      </nav>
    </header>
  );
}
