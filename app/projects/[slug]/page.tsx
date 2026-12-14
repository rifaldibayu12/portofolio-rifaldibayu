import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ArrowLeft } from "lucide-react";
import { T } from "@/components/Lang";
import Image from "next/image";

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
      id: "ZARENT adalah sistem reservasi dan manajemen penyewaan mobil berbasis web yang dirancang untuk mempermudah proses penyewaan kendaraan melalui satu platform terintegrasi. Website ini memungkinkan pengguna untuk menjelajahi berbagai pilihan mobil, melihat informasi dan detail kendaraan, serta melakukan reservasi sesuai kebutuhan penyewaan. Selain menyediakan pengalaman pemesanan bagi pengguna, ZARENT juga dilengkapi dengan sistem administrasi yang membantu pengelola dalam mengatur data kendaraan, memantau pemesanan, dan mengelola transaksi penyewaan. Pengembangan platform ini berfokus pada penyediaan proses reservasi yang lebih terstruktur, informatif, dan mudah diakses.",
      en: "ZARENT is a web-based car rental reservation and management system designed to simplify the vehicle rental process through an integrated platform. The website allows users to explore available cars, review vehicle information and details, and make reservations according to their rental needs. In addition to providing a booking experience for customers, ZARENT includes an administrative system that helps operators manage vehicle data, monitor reservations, and handle rental transactions. The platform focuses on creating a more structured, informative, and accessible reservation process.",
    },

    challenge: {
      id: "Proses penyewaan mobil secara konvensional sering kali melibatkan komunikasi manual antara pelanggan dan penyedia layanan. Informasi mengenai kendaraan, ketersediaan mobil, durasi penyewaan, dan biaya juga perlu disampaikan secara jelas agar tidak menimbulkan kesalahpahaman. Dari sisi pengelola, pencatatan data kendaraan dan transaksi membutuhkan sistem yang terorganisir agar operasional dapat berjalan dengan baik. Tantangan dalam pengembangan ZARENT adalah menggabungkan kebutuhan pengguna dan administrator ke dalam satu aplikasi yang memiliki alur penggunaan jelas, pengelolaan data terstruktur, serta proses reservasi yang lebih praktis.",
      en: "Traditional car rental processes often involve manual communication between customers and service providers. Information about vehicles, availability, rental duration, and pricing also needs to be communicated clearly to avoid misunderstandings. From the operator's perspective, vehicle records and transactions require an organized system to support daily operations. The main challenge in developing ZARENT was bringing customer and administrator requirements together in one application with clear user flows, structured data management, and a more convenient reservation process.",
    },

    features: [
      {
        id: "Registrasi dan autentikasi pengguna untuk memberikan akses ke sistem berdasarkan akun masing-masing.",
        en: "User registration and authentication to provide access to the system through individual accounts.",
      },
      {
        id: "Daftar mobil yang menampilkan pilihan kendaraan beserta informasi dan detail yang dibutuhkan pengguna.",
        en: "Car listings that display available vehicle options along with relevant information and details.",
      },
      {
        id: "Sistem reservasi yang memungkinkan pengguna melakukan pemesanan kendaraan melalui website.",
        en: "A reservation system that allows users to book vehicles directly through the website.",
      },
      {
        id: "Perhitungan durasi dan harga penyewaan berdasarkan informasi pemesanan kendaraan.",
        en: "Rental duration and price calculations based on vehicle booking information.",
      },
      {
        id: "Alur pembayaran dan pencatatan transaksi untuk mendukung proses penyewaan.",
        en: "Payment workflows and transaction records to support the rental process.",
      },
      {
        id: "Dashboard administrator untuk membantu pengelolaan kendaraan, pemesanan, dan operasional sistem.",
        en: "An administrative dashboard to support vehicle management, reservations, and system operations.",
      },
    ],

    contribution: [
      {
        id: "Merancang dan mengembangkan aplikasi web ZARENT mulai dari sisi antarmuka hingga fungsionalitas sistem.",
        en: "Designed and developed the ZARENT web application, covering both the user interface and system functionality.",
      },
      {
        id: "Menyusun struktur database dan mengimplementasikan relasi data untuk mendukung kebutuhan aplikasi.",
        en: "Designed the database structure and implemented data relationships to support application requirements.",
      },
      {
        id: "Mengembangkan fitur utama seperti autentikasi, daftar kendaraan, detail mobil, dan proses reservasi.",
        en: "Developed core features such as authentication, vehicle listings, car details, and the reservation process.",
      },
      {
        id: "Mengimplementasikan fitur pengelolaan data melalui dashboard administrator.",
        en: "Implemented data management functionality through the administrative dashboard.",
      },
      {
        id: "Melakukan pengujian fungsional untuk memastikan fitur aplikasi berjalan sesuai dengan kebutuhan sistem.",
        en: "Performed functional testing to ensure that application features worked according to system requirements.",
      },
    ],
  },

  rptra: {
    overview: {
      id: "RPTRA adalah platform informasi publik berbasis web yang dikembangkan untuk membantu masyarakat menemukan dan memperoleh informasi mengenai Ruang Publik Terpadu Ramah Anak (RPTRA) di wilayah Jakarta. Website ini menyajikan berbagai lokasi RPTRA yang dikelompokkan berdasarkan wilayah administratif sehingga pengunjung dapat menjelajahi lokasi dengan lebih mudah dan terarah. Setiap informasi lokasi dilengkapi dengan konten pendukung seperti informasi fasilitas, dokumentasi foto, dan peta lokasi. Platform ini dikembangkan untuk mengumpulkan informasi RPTRA dalam satu tempat yang mudah diakses serta memberikan pengalaman pencarian informasi yang lebih terorganisir bagi masyarakat.",
      en: "RPTRA is a web-based public information platform developed to help people discover and access information about Ruang Publik Terpadu Ramah Anak (RPTRA) locations across Jakarta. The website presents various RPTRA locations grouped by administrative region, allowing visitors to explore places more easily and systematically. Each location is supported by relevant information such as available facilities, photo documentation, and location maps. The platform was developed to bring RPTRA information together in one accessible place and provide the public with a more organized information discovery experience.",
    },

    challenge: {
      id: "Informasi mengenai lokasi RPTRA dan fasilitas yang tersedia perlu disajikan secara terstruktur agar masyarakat dapat menemukannya dengan mudah. Ketika informasi tersebar di berbagai sumber, pengunjung membutuhkan lebih banyak waktu untuk mencari dan membandingkan lokasi yang ingin diketahui. Tantangan dalam pengembangan platform ini adalah mengelompokkan data berdasarkan wilayah administratif, menyajikan informasi lokasi secara jelas, serta mengintegrasikan konten visual dan informasi pendukung ke dalam satu website. Selain itu, diperlukan sisi administrasi agar konten website dapat dikelola dan diperbarui secara lebih terorganisir.",
      en: "Information about RPTRA locations and available facilities needs to be presented in a structured way so that the public can find it easily. When information is scattered across different sources, visitors may need more time to search for and compare locations. The main challenge in developing this platform was organizing data by administrative region, presenting location information clearly, and integrating visual content with supporting information into one website. An administrative area was also needed to make website content easier to manage and maintain.",
    },

    features: [
      {
        id: "Daftar lokasi RPTRA yang membantu masyarakat menjelajahi berbagai tempat di wilayah Jakarta.",
        en: "RPTRA location listings that help the public explore different places across Jakarta.",
      },
      {
        id: "Pengelompokan lokasi berdasarkan wilayah administratif untuk mempermudah proses pencarian.",
        en: "Location categorization by administrative region to make browsing and searching easier.",
      },
      {
        id: "Halaman detail yang menyajikan informasi lebih lengkap mengenai setiap lokasi RPTRA.",
        en: "Detail pages that provide more comprehensive information about each RPTRA location.",
      },
      {
        id: "Informasi fasilitas untuk memberikan gambaran mengenai sarana yang tersedia di setiap lokasi.",
        en: "Facility information that provides an overview of the amenities available at each location.",
      },
      {
        id: "Peta lokasi yang membantu pengunjung mengetahui posisi RPTRA.",
        en: "Location maps that help visitors identify where each RPTRA is situated.",
      },
      {
        id: "Galeri foto sebagai dokumentasi visual untuk memperlihatkan kondisi dan lingkungan RPTRA.",
        en: "Photo galleries that provide visual documentation of RPTRA locations and their surroundings.",
      },
    ],

    contribution: [
      {
        id: "Mengembangkan website secara menyeluruh, mencakup bagian frontend dan backend sesuai kebutuhan proyek.",
        en: "Developed the website independently, covering both frontend and backend according to project requirements.",
      },
      {
        id: "Membangun tampilan halaman publik agar informasi lokasi RPTRA dapat ditampilkan dengan jelas dan mudah dijelajahi.",
        en: "Built the public-facing pages to present RPTRA location information clearly and make it easy to explore.",
      },
      {
        id: "Mengimplementasikan pengelompokan data lokasi berdasarkan wilayah administratif.",
        en: "Implemented location data categorization based on administrative regions.",
      },
      {
        id: "Mengembangkan pengelolaan informasi lokasi, fasilitas, dan konten pendukung website.",
        en: "Developed the management of location information, facilities, and supporting website content.",
      },
      {
        id: "Mengintegrasikan database dengan fitur website untuk mendukung penyimpanan dan penyajian informasi.",
        en: "Integrated the database with website features to support information storage and presentation.",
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
