import { Award, ArrowUpRight } from "lucide-react";
import { T } from "@/components/Lang";
import { certificates } from "@/data/certificates";

export default function Certificates() {
  const years = [...new Set(certificates.map((c) => c.year))].sort(
    (a, b) => b - a,
  );
  const issuers = new Set(certificates.map((c) => c.issuer)).size;
  const range =
    years.length > 1 ? `${years[years.length - 1]}–${years[0]}` : `${years[0]}`;

  return (
    <div className="certs">
      <header className="certs-head">
        <div>
          <p className="kick">
            <T id="PENGEMBANGAN DIRI" en="CONTINUOUS GROWTH" />
          </p>

          <h1>
            <T id="Sertifikasi" en="Certifications" />
          </h1>

          <div className="chips">
            <span>
              <b>{certificates.length}</b>{" "}
              <T id="Sertifikat" en="certificates" />
            </span>

            <span>
              <b>{issuers}</b> <T id="Penerbit" en="issuers" />
            </span>

            <span>
              <b>{range}</b>
            </span>
          </div>
        </div>

        <div>
          <p>
            <T
              id="Kumpulan sertifikasi dan pengalaman belajar yang mencerminkan perjalanan saya dalam mengembangkan keterampilan di bidang teknologi, pemrograman, dan pengembangan web."
              en="A collection of certifications and learning experiences that reflect my journey in technology, programming, and web development."
            />
          </p>
        </div>
      </header>

      {years.map((year) => {
        const list = certificates.filter((c) => c.year === year);
        return (
          <section key={year}>
            <div className="year">
              <h2>{year}</h2>
              <small>
                {list.length} <T id="SERTIFIKAT" en="CERTIFICATES" />
              </small>
            </div>
            <div className="cert-grid">
              {list.map((c) => (
                <article className="cert" key={c.title}>
                  <div className="badge">
                    <Award size={22} />
                    <b>{c.code}</b>
                  </div>
                  <div>
                    <h3>{c.title}</h3>
                    <p className="issuer">{c.issuer}</p>
                    <div className="meta">
                      <span>Issued {c.issued}</span>
                      {c.expires && <span>Expires {c.expires}</span>}
                    </div>
                    {c.credentialId && (
                      <small>Credential ID {c.credentialId}</small>
                    )}
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noopener noreferrer">
                        View credential <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
