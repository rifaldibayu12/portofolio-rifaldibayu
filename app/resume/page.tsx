"use client";

import { Download } from "lucide-react";
import { T, useLang } from "@/components/Lang";
import { resumes } from "@/data/resume";

// File PDF di folder /public, satu untuk tiap bahasa
const CV_FILE = {
  en: "/CV-Rifaldi-Bayu-Ambara.pdf",
  id: "/CV-Rifaldi-Bayu-Ambara-ID.pdf",
};

export default function Resume() {
  const { lang } = useLang();
  const isId = lang === "id";
  const r = isId ? resumes.id : resumes.en;

  return (
    <div className="resume-wrap">
      <a
        className="btn dl"
        href={isId ? CV_FILE.id : CV_FILE.en}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Download size={16} /> <T id="Unduh CV" en="Download CV" />
      </a>

      <article className="paper">
        <h1>{r.name}</h1>
        <p className="r-title">{r.title}</p>
        <p className="r-links">
          {r.location}
          {r.links.map((l) => (
            <span key={l.label}>
              {" "}
              &nbsp;|&nbsp; <a href={l.href}>{l.label}</a>
            </span>
          ))}
        </p>

        <h2>
          <T id="RINGKASAN" en="PROFESSIONAL SUMMARY" />
        </h2>
        <p>{r.summary}</p>

        <h2>
          <T id="KEAHLIAN UTAMA" en="CORE SKILLS" />
        </h2>
        <div className="skills">
          {r.skills.map((s) => (
            <div key={s.group}>
              <b>{s.group}</b>
              <span>{s.items}</span>
            </div>
          ))}
        </div>

        <h2>
          <T id="PENGALAMAN MAGANG" en="INTERNSHIP EXPERIENCE" />
        </h2>
        {r.experience.map((p) => (
          <div className="job" key={p.name}>
            <div className="job-head">
              <b>{p.name}</b>
              <span>{p.period}</span>
            </div>
            <ul>
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>
          <T id="PROYEK" en="PROJECTS" />
        </h2>
        {r.projects.map((p) => (
          <div className="job" key={p.name}>
            <div className="job-head">
              <b>{p.name}</b>
              <span>{p.period}</span>
            </div>
            <ul>
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>
          <T id="PENDIDIKAN" en="EDUCATION" />
        </h2>
        {r.education.map((e) => (
          <div className="job-head" key={e.school}>
            <span>
              <b>{e.school}</b>, {e.detail}
            </span>
            <span>{e.period}</span>
          </div>
        ))}

        <h2>
          <T id="ORGANISASI" en="ORGANIZATIONS" />
        </h2>
        {r.organizations.map((o) => (
          <div className="job-head" key={o.school}>
            <span>
              <b>{o.school}</b>, {o.detail}
            </span>
            <span>{o.period}</span>
          </div>
        ))}

        <h2>
          <T id="SERTIFIKASI" en="CERTIFICATIONS" />
        </h2>
        {r.certifications.map((c) => (
          <div className="job-head" key={c.name}>
            <span>{c.name}</span>
            <span>{c.period}</span>
          </div>
        ))}
      </article>
    </div>
  );
}
