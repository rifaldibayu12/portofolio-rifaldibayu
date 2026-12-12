import Link from "next/link";
import { projects } from "@/data/projects";
import { T } from "@/components/Lang";

export default function Projects() {
  return (
    <main className="projects-page">
      <section className="projects-heading">
        <span className="projects-label">
          <T id="PORTOFOLIO SAYA" en="MY PORTFOLIO" />
        </span>

        <h1>
          <T id="Proyek" en="Selected" />{" "}
          <span>
            <T id="Pilihan" en="Projects" />
          </span>
        </h1>

        <p>
          <T
            id="Kumpulan solusi digital yang saya kembangkan, didorong oleh rasa ingin tahu, kreativitas, dan kemampuan memecahkan masalah."
            en="A collection of digital solutions I've developed, driven by curiosity, creativity, and problem-solving."
          />
        </p>
      </section>

      <section className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="project-link">
              <div className={`project-visual ${project.theme}`}>
                <span className="project-category">
                  {project.slug === "zarent" ? (
                    <T id="APLIKASI WEB" en="WEB APPLICATION" />
                  ) : (
                    <T
                      id="PLATFORM INFORMASI PUBLIK"
                      en="PUBLIC INFORMATION PLATFORM"
                    />
                  )}
                </span>

                <span className="project-initials">{project.initials}</span>

                <span className="project-visual-name">{project.name}</span>

                <span className="project-number">0{index + 1}</span>
              </div>

              <div className="project-content">
                <span className="project-type">
                  {project.slug === "zarent" ? (
                    <T id="APLIKASI WEB" en="WEB APPLICATION" />
                  ) : (
                    <T
                      id="PLATFORM INFORMASI PUBLIK"
                      en="PUBLIC INFORMATION PLATFORM"
                    />
                  )}
                </span>

                <h2>{project.name}</h2>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <p>
                  <T id={project.descId} en={project.desc} />
                </p>

                <span className="project-view">
                  <T id="Lihat Proyek" en="View Project" /> <span>↗</span>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </section>

      <section className="projects-note">
        <span>
          <T id="LEBIH DARI SEKADAR KODE" en="MORE THAN JUST CODE" />
        </span>

        <h2>
          <T id="Mewujudkan ide menjadi" en="Building ideas into" />
          <em>
            {" "}
            <T id="solusi yang bermakna." en="meaningful solutions." />
          </em>
        </h2>

        <p>
          <T
            id="Saya senang belajar, mengeksplorasi teknologi baru, dan menciptakan pengalaman digital yang mampu menyelesaikan permasalahan nyata."
            en="I enjoy learning, exploring new technologies, and creating digital experiences that solve real-world problems."
          />
        </p>
      </section>
    </main>
  );
}
