export type Repo = {
  name: string;
  desc: string;
  tags: string[];
  url: string;
  color: string; // warna garis di atas kartu
};

export const repos: Repo[] = [
  {
    name: "Zarent Car Rental",
    desc: "Sistem reservasi rental mobil berbasis web. Pelanggan bisa melihat dan memesan mobil, membayar, lalu menerima invoice otomatis. Admin mengonfirmasi pesanan.",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    url: "https://github.com/rifaldibayu12/Zarent-Car_rental",
    color: "#2da44e",
  },
  {
    name: "InfoRPTRA Jakarta",
    desc: "Situs informasi lokasi RPTRA di Jakarta, lengkap dengan detail fasilitas, peta, dan galeri foto.",
    tags: ["Laravel", "PHP", "MySQL", "JavaScript"],
    url: "https://github.com/rifaldibayu12/InfoRPTRA",
    color: "#3b82f6",
  },
  {
    name: "Portofolio",
    desc: "Situs portofolio pribadi dengan kartu ID gantung interaktif, dibuat dengan Next.js dan TypeScript.",
    tags: ["Next.js", "TypeScript", "React"],
    url: "https://github.com/rifaldibayu12/portofolio-rifaldibayu",
    color: "#ef6a55",
  },
];
