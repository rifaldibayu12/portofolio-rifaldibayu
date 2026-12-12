import Link from "next/link";
import LanyardCard from "@/components/LanyardCard";
import Socials from "@/components/Socials";
import { Lightbulb, Puzzle, Users, ArrowRight, Download } from "lucide-react";
import Typing from "@/components/Typing";
import { T } from "@/components/Lang";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="intro">
          <span className="pill">
            <span className="status-dot"></span>
            <T
              id="Tersedia untuk proyek terpilih"
              en="Available for selected projects"
            />
          </span>
          <p className="kick">
            <T
              id="HALO, SAYA RIFALDI BAYU AMBARA"
              en="HELLO, I’M RIFALDI BAYU AMBARA"
            />
          </p>
          <h1>
            <T
              id="Saya mengubah ide menjadi pengalaman digital yang "
              en="I build digital solutions that are"
            />
            <b>
              <T
                id="sederhana, efektif, dan bermakna."
                en="functional, intuitive, and meaningful."
              />
            </b>
          </h1>
          <p>
            <T id="Berfokus pada produk" en="Focused on" /> <Typing />
          </p>
          <p>
            <T
              id="Seorang Web Developer yang senang merancang dan membangun aplikasi web dengan memperhatikan fungsionalitas, pengalaman pengguna, dan kualitas pengembangan."
              en="I'm an aspiring Web Developer passionate about transforming ideas and real-world problems into functional, user-friendly web applications through thoughtful design and technology."
            />
          </p>
          <Link href="/projects" className="btn">
            <T id="Lihat karya saya" en="Explore my work" />
            <ArrowRight size={18} strokeWidth={1.8} />
          </Link>

          <Link href="/resume" className="btn line">
            <Download size={16} strokeWidth={1.8} />
            <T id="Lihat résumé" en="View résumé" />
          </Link>
          <div className="approach">
            <h3>
              <T id="Pendekatan Saya" en="My Approach" />
            </h3>
            <div>
              <Lightbulb />
              <T id="Kreativitas" en="Creativity" />
            </div>
            <div>
              <Puzzle />
              <T id="Pemecahan Masalah" en="Problem Solving" />
            </div>
            <div>
              <Users />
              <T id="Pengalaman Pengguna" en="User Experience" />
            </div>
          </div>
        </div>
        <LanyardCard />
      </section>

      <section className="block about-rb">
        <div>
          <p className="kick">
            <T id="TENTANG SAYA" en="ABOUT ME" />
          </p>
          <h2>
            <T
              id="Membangun solusi digital yang berangkat dari "
              en="Building digital solutions that start from "
            />
            <em>
              <T id="kebutuhan nyata." en="real needs." />
            </em>
          </h2>
          <p>
            <T
              id="Saya memiliki ketertarikan dalam pengembangan aplikasi web, mulai dari merancang antarmuka hingga membangun fungsionalitas sistem. Saya senang mengeksplorasi teknologi, memecahkan masalah, dan mengubah ide menjadi aplikasi yang fungsional, terstruktur, serta mudah digunakan."
              en="I am interested in web application development, from designing interfaces to building system functionality. I enjoy exploring technology, solving problems, and turning ideas into applications that are functional, well structured, and easy to use."
            />
          </p>
          <Link href="/about">
            <T id="Kenali saya lebih jauh" en="Get to know me" /> →
          </Link>
        </div>
        <span className="based">📍 Jakarta, Indonesia</span>
      </section>

      <section className="block center" id="contact">
        <p className="kick">
          <T id="DI TEMPAT LAIN" en="ELSEWHERE ON THE INTERNET" />
        </p>
        <h2>
          <T id="Mari tetap terhubung." en="Let’s stay connected." />
        </h2>
        <Socials />
      </section>
    </>
  );
}
