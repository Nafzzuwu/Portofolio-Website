// ============================================================================
// KONFIGURASI UTAMA WEBSITE PORTOFOLIO
// ============================================================================
// Semua data profil, keahlian, proyek, dan teks ID/EN diatur dari file ini.

export const site = {
  name: "Nafariel",
  fullName: "Nafariel Dwi Ambariyono",
  email: "nafarielkom@gmail.com",
  github: "https://github.com/Nafzzuwu",
  instagram: "https://instagram.com/", // ganti dengan URL Instagram kamu
  tiktok: "https://tiktok.com/@",      // ganti dengan URL TikTok kamu
  location: "Jember, Indonesia",
};

export const skills = [
  {
    group: { id: "Fokus saat ini", en: "Current focus" },
    items: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    group: { id: "Bahasa & tools", en: "Languages & tools" },
    items: ["JavaScript", "HTML", "CSS", "jQuery", "Python", "C#"],
  },
];

// ============================================================================
// CARA MENAMBAH / MENGATUR GAMBAR PROYEK:
// 1. Taruh file gambar proyekmu (format .png, .jpg, atau .webp)
//    ke dalam folder:  public/projects/
//    Contoh: public/projects/portfolio-v2.png
//
// 2. Isi properti `image` di bawah dengan path yang diawali `/projects/`
//    Contoh: image: "/projects/portfolio-v2.png"
//
// 3. Jika belum ada gambar, biarkan `image: ""` — tampilan akan otomatis
//    memakai kartu tipografi editorial yang rapi.
// ============================================================================
export const projects = [
  {
    title: "Portfolio Website",
    image: "", // contoh: "/projects/portfolio.png"
    description: {
      id: "Website portofolio pribadi dengan Next.js, Tailwind CSS, dan Framer Motion. Mendukung dua bahasa (ID/EN) serta transisi halus.",
      en: "Personal portfolio website built with Next.js, Tailwind CSS, and Framer Motion. Features bilingual support (ID/EN) and smooth transitions.",
    },
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    year: "2026",
    href: "https://github.com/Nafzzuwu",
  },
  {
    title: "Portofolio Pertama",
    image: "", // contoh: "/projects/portofolio-pertama.png"
    description: {
      id: "Website perkenalan diri untuk tugas Pemrograman Website di Universitas Jember dengan tata letak bersih dan interaksi jQuery.",
      en: "Personal introduction website for the Web Programming course at Universitas Jember with a clean layout and jQuery interactions.",
    },
    tech: ["HTML", "CSS", "jQuery"],
    year: "2026",
    href: "https://github.com/Nafzzuwu",
  },
];

export const t = {
  id: {
    // Navbar
    navAbout: "Tentang",
    navWork: "Karya",
    navContact: "Kontak",
    navCTA: "Hubungi",

    // Hero
    heroKicker: "00 — PORTOFOLIO",
    heroStatus: "Terbuka untuk kolaborasi",
    heroRole: "Mahasiswa Teknologi Informasi & Web Developer",
    heroTagline:
      "Membangun antarmuka web yang rapi, fungsional, dan nyaman digunakan.",
    heroCTA: "Lihat karya",
    heroPortraitCaption: "UNEJ — TEKNOLOGI INFORMASI",

    // About
    aboutLabel: "01 — TENTANG",
    aboutHeading: "Berangkat dari rasa ingin tahu, bertahan karena suka membuat.",
    aboutP1: "mahasiswa aktif Teknologi Informasi di Universitas Jember, berdomisili di",
    aboutP1b:
      "Saat ini saya memfokuskan diri pada pengembangan web modern dan tertarik pada bagaimana teknologi dapat menyederhanakan masalah sehari-hari.",
    aboutP2:
      "Selain ekosistem JavaScript, saya juga mempelajari Python dan C#. Bagi saya, proses terbaik untuk berkembang adalah membangun proyek nyata, menguji hasilnya, lalu menyempurnakannya.",

    // Projects
    projectsLabel: "02 — KARYA TERPILIH",
    projectsHeading: "Proyek yang pernah dibangun.",
    projectsGithub: "Arsip di GitHub",
    projectsView: "Buka repositori",
    projectsNoImage: "Pratinjau belum ditambahkan",

    // Contact
    contactLabel: "03 — KONTAK",
    contactHeading1: "Punya ide atau proyek?",
    contactHeading2: "Mari berdiskusi.",
    contactSub:
      "Terbuka untuk kesempatan magang, kolaborasi proyek web, atau sekadar bertukar pikiran seputar pengembangan perangkat lunak.",
    contactEmail: "Kirim email",
    contactCopy: "Salin alamat email",
    contactCopied: "Email tersalin",

    // Footer
    footerTop: "Kembali ke atas",
  },

  en: {
    // Navbar
    navAbout: "About",
    navWork: "Work",
    navContact: "Contact",
    navCTA: "Contact",

    // Hero
    heroKicker: "00 — PORTFOLIO",
    heroStatus: "Open to collaboration",
    heroRole: "Information Technology Student & Web Developer",
    heroTagline:
      "Building clean, functional, and thoughtful web interfaces.",
    heroCTA: "View work",
    heroPortraitCaption: "UNEJ — INFORMATION TECHNOLOGY",

    // About
    aboutLabel: "01 — ABOUT",
    aboutHeading: "Started from curiosity, stayed because I love building.",
    aboutP1: "an Information Technology student at Universitas Jember, based in",
    aboutP1b:
      "I currently focus on modern web development and care deeply about how software simplifies everyday problems.",
    aboutP2:
      "Alongside the JavaScript ecosystem, I have worked with Python and C#. I learn best by shipping real projects, testing ideas, and refining the details.",

    // Projects
    projectsLabel: "02 — SELECTED WORK",
    projectsHeading: "Projects I have built.",
    projectsGithub: "Archive on GitHub",
    projectsView: "Open repository",
    projectsNoImage: "Preview image not added yet",

    // Contact
    contactLabel: "03 — CONTACT",
    contactHeading1: "Have an idea or project?",
    contactHeading2: "Let's talk.",
    contactSub:
      "Open to internships, web collaboration projects, or thoughtful conversations about software engineering.",
    contactEmail: "Send email",
    contactCopy: "Copy email address",
    contactCopied: "Email copied",

    // Footer
    footerTop: "Back to top",
  },
};
