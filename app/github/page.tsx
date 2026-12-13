import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { T } from "@/components/Lang";
import { repos } from "@/data/repos";

const USER = "rifaldibayu12";

type Day = { date: string; count: number; level: number };

// data kontribusi diambil dari API publik pihak ketiga, disimpan 1 jam
async function getContributions(): Promise<Day[]> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.contributions as Day[];
  } catch {
    return [];
  }
}

export default async function GithubPage() {
  const days = await getContributions();
  const total = days.reduce((sum, d) => sum + d.count, 0);

  // susun per minggu (kolom), 7 hari per kolom
  const weeks: (Day | null)[][] = [];
  if (days.length) {
    const pad = new Date(days[0].date).getUTCDay();
    const cells = [...Array(pad).fill(null), ...days];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  }
  const months = weeks.map((w) => {
    const d = w.find(Boolean);
    if (!d) return "";
    const dt = new Date(d.date);
    return dt.getUTCDate() <= 7
      ? dt.toLocaleString("en", { month: "short", timeZone: "UTC" })
      : "";
  });
  const cols = { gridTemplateColumns: `repeat(${weeks.length}, 14px)` };

  return (
    <div className="gh">
      <p className="kick">
        <T id="PORTOFOLIO GITHUB" en="GITHUB PORTFOLIO" />
      </p>
      <h1>
        <T id="Kode, kolaborasi &" en="Code, collaboration &" />
        <b>
          <T id="open source." en="open source." />
        </b>
      </h1>
      <p>
        <T
          id="Repository pilihan dan aktivitas terbaru saya di GitHub."
          en="Selected repositories and my latest activity on GitHub."
        />
      </p>

      <section>
        <h2>
          <T id="Repository pilihan" en="Featured repositories" />
        </h2>
        <div className="repo-grid">
          {repos.map((r) => (
            <a
              key={r.name}
              className="repo"
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ borderTopColor: r.color }}
            >
              <span className="tagline">
                <FaGithub /> OPEN SOURCE
              </span>
              <h3>{r.name}</h3>
              <p>{r.desc}</p>
              <div className="chips">
                {r.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="view">
                <T id="Lihat repository" en="View repository" />{" "}
                <ArrowUpRight size={16} />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="heat-card">
        <h2>
          <T id="Konsisten ngoding" en="Consistent in code" />
        </h2>
        <p className="live">
          ● LIVE GITHUB ACTIVITY &nbsp; <b>@{USER}</b>
        </p>
        {weeks.length ? (
          <>
            <div className="heat-scroll">
              <div className="heat-months" style={cols}>
                {months.map((m, i) => (
                  <span key={i}>{m}</span>
                ))}
              </div>
              <div className="heat" style={cols}>
                {weeks.map((w, i) => (
                  <div key={i}>
                    {Array.from({ length: 7 }, (_, j) => {
                      const d = w[j];
                      return d ? (
                        <i
                          key={j}
                          className={`lv${d.level}`}
                          title={`${d.count} contributions · ${d.date}`}
                        />
                      ) : (
                        <i key={j} className="empty" />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
            <div className="heat-foot">
              <span>{total} contributions in the last year</span>
              <span>
                Less <i className="lv0" />
                <i className="lv1" />
                <i className="lv2" />
                <i className="lv3" />
                <i className="lv4" /> More
              </span>
            </div>
          </>
        ) : (
          <p>
            <T
              id="Grafik belum bisa dimuat."
              en="The activity graph could not be loaded."
            />
          </p>
        )}
        <a
          className="btn line"
          href={`https://github.com/${USER}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <T id="Lihat profil GitHub saya" en="View my GitHub profile" />
        </a>
      </section>
    </div>
  );
}
