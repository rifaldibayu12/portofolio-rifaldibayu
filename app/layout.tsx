import Navbar from "@/components/Navbar";
import { LangProvider } from "@/components/Lang";
import "./globals.css";
import Socials from "@/components/Socials";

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
          <footer>
            <span className="who">
              <i /> Rifaldi Bayu Ambara
            </span>
            <span>Designed &amp; built with care · 2026</span>
            <Socials />
          </footer>
        </LangProvider>
      </body>
    </html>
  );
}
