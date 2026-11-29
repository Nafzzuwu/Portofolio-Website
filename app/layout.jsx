import "./globals.css";
import Providers from "@/components/Providers";
import { site } from "@/data/site";

export const metadata = {
  title: `${site.name} — Portofolio`,
  description: `Portofolio ${site.fullName}, mahasiswa Teknologi Informasi dan web developer.`,
  openGraph: {
    title: `${site.fullName} — Portofolio`,
    description: site.tagline,
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
