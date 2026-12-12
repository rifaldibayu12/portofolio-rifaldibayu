import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ArrowLeft } from "lucide-react";
import { T } from "@/components/Lang";

type TranslatedText = {
  id: string;
  en: string;
};

type ProjectDetail = {
  overview: TranslatedText;
  challenge: TranslatedText;
  features: TranslatedText[];
  contribution: TranslatedText[];
};

const projectDetails: Record<string, ProjectDetail> = {
  zarent: {
    overview: {
      id: "ZARENT adalah sistem reservasi dan manajemen penyewaan mobil berbasis web yang dirancang untuk mempermudah pengguna dalam mencari kendaraan, melakukan pemesanan, dan mengelola transaksi penyewaan melalui satu platform terintegrasi.",
      en: "ZARENT is a web-based car rental reservation and management system designed to simplify the process of finding vehicles, making reservations, and managing rental transactions through one integrated platform.",
    },

    challenge: {
      id: "Proses penyewaan mobil konvensional sering melibatkan komunikasi manual dan informasi yang tersebar. ZARENT bertujuan menghadirkan pengalaman reservasi yang lebih terorganisir dan mudah diakses bagi pelanggan maupun administrator.",
      en: "Traditional car rental processes can involve manual communication and fragmented information. ZARENT aims to provide a more organized and accessible reservation experience for customers and administrators.",
    },

    features: [
      {
        id: "Registrasi dan autentikasi pengguna",
        en: "User registration and authentication",
      },
      {
        id: "Daftar mobil dan informasi detail kendaraan",
        en: "Car listing and detailed vehicle information",
      },
      {
        id: "Sistem reservasi penyewaan mobil",
        en: "Car rental reservation system",
      },
      {
        id: "Perhitungan durasi dan harga penyewaan",
        en: "Rental duration and price calculation",
      },
      {
        id: "Alur pembayaran dan riwayat transaksi",
        en: "Payment workflow and transaction records",
      },
      {
        id: "Dashboard admin untuk mengelola operasional penyewaan",
        en: "Admin dashboard for managing rental operations",
      },
    ],

    contribution: [
      {
        id: "Merancang dan mengembangkan aplikasi web.",
        en: "Designed and developed the web application.",
      },
      {
        id: "Mengimplementasikan struktur database dan logika aplikasi.",
        en: "Implemented database structures and application logic.",
      },
      {
        id: "Mengembangkan fitur reservasi dan manajemen penyewaan.",
        en: "Developed the reservation and rental management features.",
      },
      {
        id: "Membangun dashboard administrator.",
        en: "Built the administrative dashboard.",
      },
    ],
  },

  rptra: {
    overview: {
      id: "RPTRA adalah platform informasi publik berbasis web yang membantu masyarakat menemukan lokasi Ruang Publik Terpadu Ramah Anak (RPTRA) di seluruh Jakarta. Platform ini menyediakan informasi lokasi, fasilitas, foto, dan peta.",
      en: "RPTRA is a web-based public information platform that helps people discover Ruang Publik Terpadu Ramah Anak (RPTRA) locations across Jakarta. It provides information about locations, facilities, photographs, and maps.",
    },

    challenge: {
      id: "Informasi mengenai lokasi dan fasilitas RPTRA terkadang sulit ditemukan karena tersebar di berbagai sumber. Platform ini mengumpulkan informasi tersebut dalam satu website yang mudah diakses masyarakat.",
      en: "Finding information about RPTRA locations and their facilities can be difficult when the information is scattered across different sources. This platform brings the information together in one accessible website.",
    },

    features: [
      {
        id: "Daftar lokasi RPTRA di seluruh Jakarta",
        en: "RPTRA listings across Jakarta",
      },
      {
        id: "Pengelompokan berdasarkan wilayah administratif",
        en: "Administrative region categorization",
      },
      {
        id: "Informasi detail setiap RPTRA",
        en: "Detailed RPTRA information",
      },
      {
        id: "Informasi fasilitas yang tersedia",
        en: "Available facilities information",
      },
      {
        id: "Peta lokasi dan petunjuk arah",
        en: "Location maps and directions",
      },
      {
        id: "Galeri foto setiap RPTRA",
        en: "Photo galleries for each RPTRA",
      },
    ],

    contribution: [
      {
        id: "Merancang dan mengembangkan aplikasi web.",
        en: "Designed and developed the web application.",
      },
      {
        id: "Mengelompokkan informasi RPTRA berdasarkan wilayah administratif.",
        en: "Organized RPTRA information by administrative region.",
      },
      {
        id: "Mengimplementasikan informasi lokasi dan fasilitas.",
        en: "Implemented location details and facility information.",
      },
      {
        id: "Mengintegrasikan fitur peta dan galeri foto.",
        en: "Integrated map and photo gallery features.",
      },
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
        <ArrowLeft size={14} strokeWidth={1.8} />
        <T id="Kembali ke Proyek" en="Back to Projects" />
      </Link>

      <section className="detail-hero">
        <span className="detail-label">
          {slug === "zarent" ? (
            <T id="APLIKASI WEB" en="WEB APPLICATION" />
          ) : (
            <T
              id="PLATFORM INFORMASI PUBLIK"
              en="PUBLIC INFORMATION PLATFORM"
            />
          )}
        </span>

        <h1>{project.name}</h1>

        <p>
          <T id={project.descId} en={project.desc} />
        </p>

        <div className="detail-tech">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </section>

      <section className={`detail-preview ${project.theme}`}>
        <span>{project.initials}</span>
        <h2>{project.name}</h2>
        <p>
          <T id="PRATINJAU PROYEK" en="PROJECT PREVIEW" />
        </p>
      </section>

      <section className="detail-section">
        <span className="detail-number">
          01 / <T id="GAMBARAN UMUM" en="OVERVIEW" />
        </span>

        <h2>
          <T id="Tentang Proyek" en="About the Project" />
        </h2>

        <p>
          <T id={detail.overview.id} en={detail.overview.en} />
        </p>
      </section>

      <section className="detail-section">
        <span className="detail-number">
          02 / <T id="TANTANGAN" en="CHALLENGE" />
        </span>

        <h2>
          <T id="Tantangan Proyek" en="The Challenge" />
        </h2>

        <p>
          <T id={detail.challenge.id} en={detail.challenge.en} />
        </p>
      </section>

      <section className="detail-section">
        <span className="detail-number">
          03 / <T id="FITUR" en="FEATURES" />
        </span>

        <h2>
          <T id="Fitur Utama" en="Key Features" />
        </h2>

        <div className="detail-feature-grid">
          {detail.features.map((feature, index) => (
            <article key={index}>
              <span>0{index + 1}</span>
              <h3>
                <T id={feature.id} en={feature.en} />
              </h3>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <span className="detail-number">
          04 / <T id="KONTRIBUSI" en="CONTRIBUTION" />
        </span>

        <h2>
          <T id="Kontribusi Saya" en="My Contribution" />
        </h2>

        <ul className="detail-contribution">
          {detail.contribution.map((item, index) => (
            <li key={index}>
              <T id={item.id} en={item.en} />
            </li>
          ))}
        </ul>
      </section>

      <section className="detail-footer">
        <span>
          <T id="LANGKAH SELANJUTNYA" en="WHAT'S NEXT?" />
        </span>

        <h2>
          <T id="Jelajahi proyek lainnya." en="Explore another project." />
        </h2>

        <Link href="/projects">
          <T id="Lihat Semua Proyek" en="View All Projects" /> ↗
        </Link>
      </section>
    </main>
  );
}
