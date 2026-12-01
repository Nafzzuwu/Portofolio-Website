// ============================================================================
// KONFIGURASI UTAMA WEBSITE PORTOFOLIO
// ============================================================================
// Semua data profil, keahlian, proyek, dan teks ID/EN diatur dari file ini.

export const site = {
  name: "Nafariel",
  fullName: "Nafariel Dwi Ambariyono",
  email: "nafarielkom@gmail.com",
  github: "https://github.com/Nafzzuwu",
  instagram: "https://www.instagram.com/nafzzwthyu_",
  tiktok: "https://www.tiktok.com/@n4fzz",
  location: "Jember, Indonesia",
};

export const skills = [
  {
    group: { id: "Fokus saat ini", en: "Current focus" },
    items: ["Reverse Engineering", "Android App", "Web Development"],
  },
  {
    group: { id: "Bahasa & tools", en: "Languages & tools" },
    items: ["Flutter", "HTML", "LUA", "Java", "Python", "C# & C++"],
  },
];

export const projects = [
  {
    title: "TitikCuan App",
    image: "/projects/titikcuan_showcase.png",
    description: {
      id: "TitikCuan adalah sistem Point of Sale (POS) pintar berbasis mobile yang dirancang khusus untuk membantu pelaku UMKM berpindah atau dinamis (seperti pedagang keliling, food truck, hingga gerai pop-up).",
      en: "TitikCuan is a smart mobile-based Point of Sale (POS) system specifically designed to help MSME actors who move or are dynamic (such as street vendors, food trucks, and pop-up stalls).",
    },
    tech: ["Dart", "HTML", "Flutter"],
    year: "2026",
    href: "https://github.com/Nafzzuwu/TitikCuanApp",
  },
  {
    title: "qb-autoimpounds",
    image: "/projects/qb-autoimpound_showcase.png",
    description: {
      id: "qb-autoimpound adalah FiveM script yang dibangun untuk QBCore Framework, dirancang untuk meningkatkan manajemen kendaraan dengan menyediakan sistem derek otomatis dan manual.",
      en: "qb-autoimpound is a FiveM script built for the QBCore Framework, designed to enhance vehicle management by providing both automatic and manual impounding systems.",
    },
    tech: ["LUA"],
    year: "2025",
    href: "https://github.com/Nafzzuwu/qb-autoimpound",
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
    heroKicker: "PORTOFOLIO",
    heroStatus: "Terbuka untuk kolaborasi",
    heroRole: "Mahasiswa Teknologi Informasi & Fullstack Developer",
    heroTagline:
      "Memahami cara kerja software, membangun sistem, dan menciptakan pengalaman web yang modern.",
    heroCTA: "Lihat karya",
    heroPortraitCaption: "UNEJ — TEKNOLOGI INFORMASI",

    // About
    aboutLabel: "TENTANG",
    aboutHeading: "Lihat dan Pelajari, apa yang bisa diciptakan maka ciptakanlah.",
    aboutP1: "mahasiswa aktif Teknologi Informasi di Universitas Jember, berdomisili di",
    aboutP1b:
      "Saya menyukai reverse engineering untuk memahami bagaimana sebuah software bekerja di balik layar, serta mengembangkan server FiveM dengan membangun dan menyesuaikan berbagai sistem di dalamnya.",
    aboutP2:
      "Di waktu lain, saya juga senang membangun website modern dengan desain yang bersih, interaktif, dan fungsional. Bagi saya, setiap proyek adalah kesempatan untuk mempelajari sesuatu yang baru, bereksperimen, dan menciptakan solusi dari ide yang sederhana.",

    // Projects
    projectsLabel: "KARYA TERPILIH",
    projectsHeading: "Proyek yang pernah dibangun.",
    projectsGithub: "Arsip di GitHub",
    projectsView: "Buka repositori",
    projectsNoImage: "Pratinjau belum ditambahkan",

    // Contact
    contactLabel: "KONTAK",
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
    heroKicker: "PORTFOLIO",
    heroStatus: "Open to collaboration",
    heroRole: "Information Technology Student & Fullstack Developer",
    heroTagline:
      "Understanding software, building systems, and crafting modern web experiences.",
    heroCTA: "View work",
    heroPortraitCaption: "UNEJ — INFORMATION TECHNOLOGY",

    // About
    aboutLabel: "ABOUT",
    aboutHeading: "Watch and Learn, whatever can be created, create it.",
    aboutP1: "an Information Technology student at Universitas Jember, based in",
    aboutP1b:
      "I enjoy reverse engineering to understand how software works under the hood, as well as developing FiveM servers by building and customizing various systems.",
    aboutP2:
      "I also enjoy creating modern websites with clean, interactive, and functional designs. To me, every project is an opportunity to learn something new, experiment, and turn simple ideas into meaningful solutions.",

    // Projects
    projectsLabel: "SELECTED WORK",
    projectsHeading: "Projects I have built.",
    projectsGithub: "Archive on GitHub",
    projectsView: "Open repository",
    projectsNoImage: "Preview image not added yet",

    // Contact
    contactLabel: "CONTACT",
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
