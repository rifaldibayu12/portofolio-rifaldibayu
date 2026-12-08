import Navbar from "@/components/Navbar";
import { LangProvider } from "@/components/Lang";
import "./globals.css";

export const metadata = { title: "Rifaldi Bayu Ambara | Portfolio" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <LangProvider>
          <Navbar />
          <main>{children}</main>
          <footer>Designed &amp; built with care · 2026</footer>
        </LangProvider>
      </body>
    </html>
  );
}
