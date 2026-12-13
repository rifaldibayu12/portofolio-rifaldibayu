export type Certificate = {
  title: string;
  issuer: string;
  code: string; // 2 huruf, tampil di bawah ikon
  year: number;
  issued: string;
  expires?: string;
  credentialId?: string;
  url?: string; // link verifikasi
};

export const certificates: Certificate[] = [
  {
    title: "Pemrograman Berdasarkan Objek Java OOP",
    issuer: "goKampus University",
    code: "GK",
    year: 2022,
    issued: "May 2022",
    url: "https://drive.google.com/file/d/1vPTqOKzWHrFms51uhusy0LHaYTC5PY0F/view?usp=sharing",
  },
];
