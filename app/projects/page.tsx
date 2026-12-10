import Link from "next/link";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <main className="projects-page">
      <section className="projects-heading">
        <span className="projects-label">MY PORTFOLIO</span>

        <h1>
          Selected <span>Projects</span>
        </h1>

        <p>
          A collection of digital solutions I've developed, driven by curiosity,
          creativity, and problem-solving.
        </p>
      </section>

      <section className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="project-link">
              <div className={`project-visual ${project.theme}`}>
                <span className="project-category">{project.category}</span>

                <span className="project-initials">{project.initials}</span>

                <span className="project-visual-name">{project.name}</span>

                <span className="project-number">0{index + 1}</span>
              </div>

              <div className="project-content">
                <span className="project-type">{project.category}</span>

                <h2>{project.name}</h2>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <p>{project.desc}</p>

                <span className="project-view">
                  View Project <span>↗</span>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </section>

      <section className="projects-note">
        <span>MORE THAN JUST CODE</span>
        <h2>
          Building ideas into
          <em> meaningful solutions.</em>
        </h2>
        <p>
          I enjoy learning, exploring new technologies, and creating digital
          experiences that solve real-world problems.
        </p>
      </section>
    </main>
  );
}
