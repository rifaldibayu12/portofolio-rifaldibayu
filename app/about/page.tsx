"use client";

import { T } from "@/components/Lang";

export default function About() {
  return (
    <section className="about-page">
      <div className="about-heading">
        <span className="about-label">
          <T id="TENTANG SAYA" en="ABOUT ME" />
        </span>

        <h1>
          <T id="Kenali Siapa" en="Get to Know" />{" "}
          <span>
            <T id="Saya" en="Me" />
          </span>
        </h1>
      </div>

      <div className="about-grid">
        <article className="about-card">
          <p>
            <T id="Halo, saya" en="Hi, I'm" />{" "}
            <strong>Rifaldi Bayu Ambara</strong>,{" "}
            <T
              id="mahasiswa ICT di Asia e University yang memiliki ketertarikan pada pengembangan web, teknologi, dan pengalaman digital."
              en="an ICT student at Asia e University with a strong interest in web development, technology, and digital experiences."
            />
          </p>

          <p>
            <T
              id="Saya senang mengubah ide menjadi website yang fungsional, intuitif, dan mudah digunakan. Bagi saya, pengembangan web bukan hanya tentang menulis kode, tetapi juga memahami kebutuhan pengguna dan menemukan solusi yang tepat."
              en="I enjoy turning ideas into functional, intuitive, and user-friendly websites. For me, web development is not just about writing code, but also understanding user needs and finding the right solutions."
            />
          </p>

          <p>
            <T
              id="Dalam perjalanan saya, saya telah mengerjakan berbagai proyek pengembangan web, mulai dari sistem reservasi rental mobil ZARENT hingga website informasi RPTRA. Saya juga mendapatkan pengalaman di bidang IT Support, termasuk membantu pengembangan halaman login berbasis Laravel dan memantau sistem operasional."
              en="Throughout my journey, I have worked on various web development projects, from the ZARENT car rental reservation system to an RPTRA information website. I have also gained IT Support experience, including assisting with a Laravel-based login page and monitoring operational systems."
            />
          </p>

          <p>
            <T
              id="Saat ini, saya terus mengembangkan kemampuan di bidang frontend development, backend development, dan UI/UX design. Saya senang belajar melalui praktik, mengeksplorasi teknologi baru, dan membangun solusi digital yang memiliki manfaat nyata."
              en="Currently, I continue to develop my skills in frontend development, backend development, and UI/UX design. I enjoy learning through practice, exploring new technologies, and building digital solutions that create meaningful value."
            />
          </p>

          <div className="about-tags">
            <span>Web Development</span>
            <span>Problem Solving</span>
            <span>User Experience</span>
          </div>
        </article>

        <aside className="about-visual">
          <div className="visual-glow"></div>

          <div className="visual-content">
            <div className="visual-top">
              <span className="visual-dot"></span>
              <span className="visual-dot"></span>
              <span className="visual-dot"></span>
              <span className="visual-title">MY DEVELOPMENT SPACE</span>
            </div>

            <div className="visual-code">
              <div className="code-line">
                <span className="code-purple">const</span>{" "}
                <span className="code-green">developer</span> = {"{"}
              </div>

              <div className="code-line indent">
                <span className="code-blue">name</span>:{" "}
                <span className="code-yellow">"Rifaldi"</span>,
              </div>

              <div className="code-line indent">
                <span className="code-blue">interest</span>: [
              </div>

              <div className="code-line indent2">
                <span className="code-yellow">"Web Development"</span>,
              </div>

              <div className="code-line indent2">
                <span className="code-yellow">"UI/UX Design"</span>
              </div>

              <div className="code-line indent">],</div>

              <div className="code-line indent">
                <span className="code-blue">mindset</span>:{" "}
                <span className="code-yellow">"Keep Learning"</span>
              </div>

              <div className="code-line">{"};"}</div>
            </div>

            <div className="visual-bottom">
              <div className="visual-status">
                <span></span>
                Always Learning
              </div>
              <span className="visual-bracket">{"</>"}</span>
            </div>
          </div>

          <div className="visual-floating visual-floating-one">
            <span>01</span>
            <small>BUILD</small>
          </div>

          <div className="visual-floating visual-floating-two">
            <span>✳</span>
            <small>CREATE</small>
          </div>
        </aside>
      </div>

      <div className="about-extra">
        <div className="about-extra-heading">
          <span className="about-label">
            <T id="DI LUAR CODING" en="A LITTLE MORE ABOUT ME" />
          </span>
          <h2>
            <T id="Di Luar Coding, Saya Suka" en="Beyond Coding, I Enjoy" />
          </h2>
        </div>

        <div className="personality-grid">
          <div className="personality-item">
            <span className="personality-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                <path d="M8 7h8M8 11h7" />
              </svg>
            </span>
            <h3>
              <T id="Terus Belajar" en="Continuous Learning" />
            </h3>
            <p>
              <T
                id="Senang mempelajari hal baru dan mengembangkan kemampuan melalui pengalaman dan praktik."
                en="I enjoy learning new things and improving my skills through experience and practice."
              />
            </p>
          </div>

          <div className="personality-item">
            <span className="personality-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
                <path d="M8.5 8.5 6.4 6.4M17.6 17.6l-2.1-2.1M15.5 8.5l2.1-2.1M6.4 17.6l2.1-2.1" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </span>
            <h3>
              <T id="Berpikir Kreatif" en="Creative Thinking" />
            </h3>
            <p>
              <T
                id="Menyukai tantangan, mencari solusi, dan memperhatikan detail dalam setiap pekerjaan."
                en="I enjoy challenges, finding solutions, and paying attention to details in every task."
              />
            </p>
          </div>

          <div className="personality-item">
            <span className="personality-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <circle cx="9" cy="8" r="3" />
                <circle cx="17" cy="9" r="2.5" />
                <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14c3.3-.4 6 2.1 6 5" />
              </svg>
            </span>
            <h3>
              <T id="Kolaborasi" en="Collaboration" />
            </h3>
            <p>
              <T
                id="Menghargai kerja sama tim, berbagi ide, dan belajar dari sudut pandang orang lain."
                en="I value teamwork, sharing ideas, and learning from different perspectives."
              />
            </p>
          </div>
        </div>

        <div className="about-focus">
          <div className="about-focus-content">
            <span className="about-focus-label">
              <T id="FOKUS SAAT INI" en="CURRENT FOCUS" />
            </span>

            <h2>
              <T
                id="Membangun pengalaman digital yang bermakna."
                en="Building meaningful digital experiences."
              />
            </h2>

            <p>
              <T
                id="Saya berfokus pada pengembangan aplikasi web yang fungsional dan mudah digunakan, dengan menggabungkan frontend, backend, dan UI/UX design."
                en="I'm focused on developing functional and user-friendly web applications, combining frontend development, backend functionality, and thoughtful UI/UX design."
              />
            </p>
          </div>

          <div className="about-focus-tags">
            <span>Next.js</span>
            <span>Laravel</span>
            <span>Frontend Development</span>
            <span>Backend Development</span>
            <span>UI/UX Design</span>
            <span>Problem Solving</span>
          </div>
        </div>

        <section className="experience-section">
          <div className="experience-heading">
            <div>
              <span className="about-label">
                <T id="PERJALANAN PROFESIONAL" en="PROFESSIONAL JOURNEY" />
              </span>

              <h2>
                <T id="Pengalaman Kerja" en="Work Experience" />
              </h2>
            </div>

            <p>
              <T
                id="Pengalaman praktis saya dalam mendukung pengembangan website dan operasional teknologi informasi."
                en="My practical experience in supporting website development and information technology operations."
              />
            </p>
          </div>

          <div className="experience-timeline">
            <div className="experience-marker">
              <span>01</span>
            </div>

            <article className="experience-card">
              <div className="experience-card-header">
                <div>
                  <h3>PT Artisan Wahyu</h3>
                  <span className="experience-role">
                    <T id="IT Support · Magang" en="IT Support · Intern" />
                  </span>
                </div>

                <span className="experience-date">
                  <T
                    id="Juli 2023 — September 2023"
                    en="July 2023 — September 2023"
                  />
                </span>
              </div>

              <ul className="experience-list">
                <li>
                  <T
                    id="Membantu pengembangan halaman login website menggunakan Laravel dan PHP."
                    en="Assisted in developing a website login page using Laravel and PHP."
                  />
                </li>

                <li>
                  <T
                    id="Membantu migrasi proyek website dari lingkungan pengembangan lokal yang sudah ada ke lingkungan lokal yang baru."
                    en="Assisted in migrating a website project from an existing local development environment to a new local environment."
                  />
                </li>

                <li>
                  <T
                    id="Memantau sistem operasional mal melalui Mall Command Center, termasuk lift, eskalator, CCTV, pendingin ruangan (AC), dan sistem penghitung pengunjung."
                    en="Monitored mall operational systems through the Mall Command Center, including elevators, escalators, CCTV, air conditioning (AC), and people-counting systems."
                  />
                </li>

                <li>
                  <T
                    id="Mendukung operasional IT dan memantau sistem teknis untuk membantu memastikan kelancaran operasional mal."
                    en="Supported IT operations and monitored technical systems to help ensure smooth mall operations."
                  />
                </li>
              </ul>

              <div className="experience-tags">
                <span>Laravel</span>
                <span>PHP</span>
                <span>Website Migration</span>
                <span>IT Support</span>
                <span>Mall Command Center</span>
              </div>
            </article>
          </div>
        </section>
      </div>
    </section>
  );
}
