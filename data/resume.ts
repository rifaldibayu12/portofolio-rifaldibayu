const shared = {
  name: "Rifaldi Bayu Ambara",
  location: "Jakarta, Indonesia",
  links: [
    { label: "Email", href: "mailto:rifaldi.bayu12@gmail.com" },
    { label: "GitHub", href: "https://github.com/rifaldibayu12" },
    { label: "Portfolio", href: "https://portofolio-rifaldibayu.vercel.app/" },
    { label: "Instagram", href: "https://www.instagram.com/rifaldibayu_/" },
  ],
};

const en = {
  ...shared,
  title: "ICT Student | Web Developer (Laravel) | IT Support",
  summary:
    "An Information and Communication Technology student at Asia e University with a strong interest in Web Development and IT Support. Experienced in developing web applications using Laravel and PHP, assisting with website migration, and supporting IT operations during an internship at PT Artisan Wahyu. Familiar with HTML, CSS, JavaScript, MySQL, Android Studio, and Figma. Detail-oriented, adaptable, and motivated to apply technical knowledge in a professional environment while continuously developing new skills.",
  skills: [
    {
      group: "Hard Skills",
      items: "Laravel, PHP, JavaScript, HTML, CSS, MySQL",
    },
    {
      group: "Tools",
      items: "Filament, Tailwind CSS, Git, GitHub, Android Studio, Figma",
    },
    {
      group: "Soft Skills",
      items: "Teamwork, Adaptability, Attention to Detail, Time Management",
    },
    {
      group: "Also",
      items: "Problem Solving, Analytical Thinking, Positive Attitude",
    },
  ],
  experience: [
    {
      name: "IT Support Intern | PT Artisan Wahyu",
      period: "Jul 2023 – Sep 2023",
      points: [
        "Assisted in developing a website login page using Laravel and PHP.",
        "Assisted in migrating a website project from an existing local development environment to a new one.",
        "Monitored mall operational systems through the Mall Command Center, including elevators, escalators, CCTV, air conditioning, and people-counting systems.",
        "Supported IT operations and monitored technical systems to help ensure smooth mall operations.",
      ],
    },
  ],
  projects: [
    {
      name: "ZARENT | Car Rental Reservation and Management System",
      period: "Personal / Academic Project",
      points: [
        "Built a web-based car rental platform with Laravel 12, PHP, and MySQL where users browse cars, view details, and make reservations.",
        "Implemented user authentication, booking management, rental price calculation, and payment workflows.",
        "Built an admin dashboard with Filament 4 to manage vehicles, brands, categories, bookings, users, and website content.",
        "Technologies: Laravel 12, PHP, MySQL, Filament 4, JavaScript, Tailwind CSS, Git, GitHub.",
      ],
    },
    {
      name: "RPTRA | Public Space Information and Location Platform",
      period: "Academic / Personal Project",
      points: [
        "Built a web platform to help the public discover RPTRA (Child-Friendly Integrated Public Spaces) across Jakarta.",
        "Implemented location listings with descriptions, facilities, maps, and photo galleries, organized by administrative region.",
        "Technologies: Laravel 12, PHP, MySQL, Filament 4, JavaScript, Tailwind CSS, Git, GitHub.",
      ],
    },
  ],
  education: [
    {
      school: "Asia e University",
      detail: "Bachelor of ICT (BICT), GPA 3.68/4.00",
      period: "Sep 2022 – Present",
    },
    {
      school: "CEP-CCIT FTUI, Universitas Indonesia",
      detail: "Professional Degree, Software Engineer, GPA 3.4/4",
      period: "Sep 2021 – Sep 2023",
    },
    {
      school: "SMA Angkasa 1 Halim Perdana Kusuma",
      detail: "Mathematics and Natural Sciences",
      period: "Jul 2018 – Jul 2021",
    },
  ],
  organizations: [
    {
      school: "Google Developer Student Clubs UI (GDSC UI)",
      detail: "Member, backend, frontend, cloud, and mobile learning",
      period: "Oct 2021 – Sep 2022",
    },
    {
      school: "Komunitas Android (Komandro) FT UI",
      detail: "Member, Java, OOP, web basics, and UI/UX",
      period: "Sep 2021 – Sep 2022",
    },
  ],
  certifications: [
    {
      name: "Pemrograman Berdasarkan Objek Java OOP, goKampus University",
      period: "May 2022",
    },
  ],
};

// `typeof en` bikin TypeScript memberi error kalau ada field yang lupa diterjemahkan
const id: typeof en = {
  ...shared,
  title: "Mahasiswa ICT | Web Developer (Laravel) | IT Support",
  summary:
    "Mahasiswa Information and Communication Technology di Asia e University dengan minat besar pada Web Development dan IT Support. Berpengalaman membangun aplikasi web menggunakan Laravel dan PHP, membantu migrasi website, serta mendukung operasional IT saat magang di PT Artisan Wahyu. Familiar dengan HTML, CSS, JavaScript, MySQL, Android Studio, dan Figma. Teliti, adaptif, dan termotivasi untuk menerapkan ilmu teknis di lingkungan profesional sambil terus mengembangkan keterampilan baru.",
  skills: [
    {
      group: "Hard Skills",
      items: "Laravel, PHP, JavaScript, HTML, CSS, MySQL",
    },
    {
      group: "Tools",
      items: "Filament, Tailwind CSS, Git, GitHub, Android Studio, Figma",
    },
    {
      group: "Soft Skills",
      items: "Kerja Sama Tim, Adaptabilitas, Ketelitian, Manajemen Waktu",
    },
    {
      group: "Lainnya",
      items: "Pemecahan Masalah, Berpikir Analitis, Sikap Positif",
    },
  ],
  experience: [
    {
      name: "Magang IT Support | PT Artisan Wahyu",
      period: "Jul 2023 – Sep 2023",
      points: [
        "Membantu mengembangkan halaman login website menggunakan Laravel dan PHP.",
        "Membantu memigrasikan proyek website dari lingkungan pengembangan lokal yang ada ke lingkungan yang baru.",
        "Memantau sistem operasional mal melalui Mall Command Center, meliputi lift, eskalator, CCTV, pendingin udara, dan sistem penghitung pengunjung.",
        "Mendukung operasional IT dan memantau sistem teknis agar operasional mal berjalan lancar.",
      ],
    },
  ],
  projects: [
    {
      name: "ZARENT | Sistem Reservasi dan Manajemen Rental Mobil",
      period: "Proyek Pribadi / Akademik",
      points: [
        "Membangun platform rental mobil berbasis web dengan Laravel 12, PHP, dan MySQL, di mana pengguna dapat melihat mobil, membuka detailnya, dan melakukan reservasi.",
        "Mengimplementasikan autentikasi pengguna, manajemen pemesanan, perhitungan harga sewa, dan alur pembayaran.",
        "Membangun dashboard admin dengan Filament 4 untuk mengelola kendaraan, merek, kategori, pemesanan, pengguna, dan konten website.",
        "Teknologi: Laravel 12, PHP, MySQL, Filament 4, JavaScript, Tailwind CSS, Git, GitHub.",
      ],
    },
    {
      name: "RPTRA | Platform Informasi dan Lokasi Ruang Publik",
      period: "Proyek Akademik / Pribadi",
      points: [
        "Membangun platform web untuk membantu masyarakat menemukan RPTRA (Ruang Publik Terpadu Ramah Anak) di seluruh Jakarta.",
        "Mengimplementasikan daftar lokasi lengkap dengan deskripsi, fasilitas, peta, dan galeri foto, yang dikelompokkan berdasarkan wilayah administrasi.",
        "Teknologi: Laravel 12, PHP, MySQL, Filament 4, JavaScript, Tailwind CSS, Git, GitHub.",
      ],
    },
  ],
  education: [
    {
      school: "Asia e University",
      detail: "Sarjana ICT (BICT), IPK 3.68/4.00",
      period: "Sep 2022 – Sekarang",
    },
    {
      school: "CEP-CCIT FTUI, Universitas Indonesia",
      detail: "Gelar Profesional, Software Engineer, IPK 3.4/4",
      period: "Sep 2021 – Sep 2023",
    },
    {
      school: "SMA Angkasa 1 Halim Perdana Kusuma",
      detail: "Matematika dan Ilmu Pengetahuan Alam (MIPA)",
      period: "Jul 2018 – Jul 2021",
    },
  ],
  organizations: [
    {
      school: "Google Developer Student Clubs UI (GDSC UI)",
      detail: "Anggota; belajar backend, frontend, cloud, dan mobile",
      period: "Okt 2021 – Sep 2022",
    },
    {
      school: "Komunitas Android (Komandro) FT UI",
      detail: "Anggota; belajar Java, OOP, dasar web, dan UI/UX",
      period: "Sep 2021 – Sep 2022",
    },
  ],
  certifications: [
    {
      name: "Pemrograman Berdasarkan Objek Java OOP, goKampus University",
      period: "Mei 2022",
    },
  ],
};

export const resumes = { en, id };
