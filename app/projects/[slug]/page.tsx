import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

const projectDetails: Record<
  string,
  {
    overview: string;
    challenge: string;
    features: string[];
    contribution: string[];
  }
> = {
  zarent: {
    overview:
      "ZARENT is a web-based car rental reservation and management system designed to simplify the process of finding vehicles, making reservations, and managing rental transactions through one integrated platform.",

    challenge:
      "Traditional car rental processes can involve manual communication and fragmented information. ZARENT aims to provide a more organized and accessible reservation experience for customers and administrators.",

    features: [
      "User registration and authentication",
      "Car listing and detailed vehicle information",
      "Car rental reservation system",
      "Rental duration and price calculation",
      "Payment workflow and transaction records",
      "Admin dashboard for managing rental operations",
    ],

    contribution: [
      "Designed and developed the web application.",
      "Implemented database structures and application logic.",
      "Developed the reservation and rental management features.",
      "Built the administrative dashboard.",
    ],
  },

  rptra: {
    overview:
      "RPTRA is a web-based public information platform that helps people discover Ruang Publik Terpadu Ramah Anak (RPTRA) locations across Jakarta. It provides information about locations, facilities, photographs, and maps.",

    challenge:
      "Finding information about RPTRA locations and their facilities can be difficult when the information is scattered across different sources. This platform brings the information together in one accessible website.",

    features: [
      "RPTRA listings across Jakarta",
      "Administrative region categorization",
      "Detailed RPTRA information",
      "Available facilities information",
      "Location maps and directions",
      "Photo galleries for each RPTRA",
    ],

    contribution: [
      "Designed and developed the web application.",
      "Organized RPTRA information by administrative region.",
      "Implemented location details and facility information.",
      "Integrated map and photo gallery features.",
    ],
  },
};

export default async function Detail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);
  const detail = projectDetails[slug];

  if (!project || !detail) notFound();

  return (
    <main className="project-detail">
      <Link href="/projects" className="project-back">
        ← Back to Projects
      </Link>

      <section className="detail-hero">
        <span className="detail-label">{project.category}</span>

        <h1>{project.name}</h1>

        <p>{project.desc}</p>

        <div className="detail-tech">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </section>

      <section className={`detail-preview ${project.theme}`}>
        <span>{project.initials}</span>
        <h2>{project.name}</h2>
        <p>PROJECT PREVIEW</p>
      </section>

      <section className="detail-section">
        <span className="detail-number">01 / OVERVIEW</span>
        <h2>About the Project</h2>
        <p>{detail.overview}</p>
      </section>

      <section className="detail-section">
        <span className="detail-number">02 / CHALLENGE</span>
        <h2>The Challenge</h2>
        <p>{detail.challenge}</p>
      </section>

      <section className="detail-section">
        <span className="detail-number">03 / FEATURES</span>
        <h2>Key Features</h2>

        <div className="detail-feature-grid">
          {detail.features.map((feature, index) => (
            <article key={feature}>
              <span>0{index + 1}</span>
              <h3>{feature}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <span className="detail-number">04 / CONTRIBUTION</span>
        <h2>My Contribution</h2>

        <ul className="detail-contribution">
          {detail.contribution.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="detail-footer">
        <span>WHAT'S NEXT?</span>
        <h2>Explore another project.</h2>
        <Link href="/projects">View All Projects ↗</Link>
      </section>
    </main>
  );
}
