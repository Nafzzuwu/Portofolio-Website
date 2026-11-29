// Semua teks tersedia dalam dua bahasa.
// Tambah/ubah konten di sini — komponen otomatis menyesuaikan.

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
    group: { id: "Sedang saya dalami", en: "Currently learning" },
    items: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    group: { id: "Sudah saya pakai", en: "Previously used" },
    items: ["JavaScript", "HTML", "CSS", "jQuery", "Python", "C#"],
  },
];

// gradient: warna untuk thumbnail kartu proyek (from, to)
export const projects = [
  {
    title: "Portfolio Website",
    description: {
      id: "Website portofolio pribadi dibangun dengan Next.js, Tailwind CSS, dan Framer Motion. Menampilkan karya, skill, dan kontak secara interaktif.",
      en: "Personal portfolio website built with Next.js, Tailwind CSS, and Framer Motion. Showcasing projects, skills, and contact interactively.",
    },
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    year: "2026",
    href: "https://github.com/Nafzzuwu",
    gradient: "from-[#101a2b] to-[#1e3a5f]",
    accentColor: "#f2b134",
    // emoji/icon yang muncul di thumbnail
    icon: "🌐",
  },
  {
    title: "Portofolio Pertama",
    description: {
      id: "Website perkenalan diri untuk tugas Pemrograman Website di Universitas Jember. Desain bersih dengan interaksi jQuery.",
      en: "Personal introduction website built for the Web Programming course at Universitas Jember. Clean design with jQuery interactions.",
    },
    tech: ["HTML", "CSS", "jQuery"],
    year: "2026",
    href: "https://github.com/Nafzzuwu",
    gradient: "from-[#1a2b10] to-[#2d4a1a]",
    accentColor: "#86bcc4",
    icon: "✦",
  },
];

export const t = {
  id: {
    // Navbar
    navAbout: "Tentang",
    navWork: "Karya",
    navContact: "Kontak",
    navCTA: "Hubungi saya",

    // Hero
    heroBadge: "Terbuka untuk kolaborasi",
    heroRole: "Web Developer & IT Student",
    heroTagline:
      "Mahasiswa Teknologi Informasi yang membangun web yang berguna, sederhana, dan enak dipakai.",
    heroCTA: "Lihat karya",

    // About
    aboutLabel: "Tentang saya",
    aboutHeading: "Berangkat dari rasa ingin tahu, bertahan karena suka membuat.",
    aboutHighlight: "bertahan",
    aboutP1: "mahasiswa aktif Teknologi Informasi di Universitas Jember, tinggal di",
    aboutP1b: "Saat ini saya memperdalam pengembangan web dan senang memahami bagaimana teknologi membantu menyelesaikan masalah sehari-hari.",
    aboutP2: "Saya sudah belajar Python, C#, JavaScript, HTML, dan CSS. Perjalanannya masih panjang, dan saya menikmati prosesnya: mencoba, membuat, lalu belajar dari setiap hal yang saya bangun.",

    // Projects
    projectsLabel: "Karya",
    projectsHeading: "Karya terpilih",
    projectsGithub: "Lihat semua di GitHub",
    projectsView: "Lihat proyek",

    // Contact
    contactLabel: "Kontak",
    contactHeading1: "Punya ide?",
    contactHeading2: "Ayo ngobrol.",
    contactSub: "Terbuka untuk magang, proyek kolaborasi, atau sekadar bertukar pikiran soal web.",
    contactEmail: "Kirim email",
    contactCopy: "Salin email",
    contactCopied: "✓ Email tersalin!",

    // Footer
    footerBuilt: "Dibangun dengan Next.js & Framer Motion",
  },

  en: {
    // Navbar
    navAbout: "About",
    navWork: "Work",
    navContact: "Contact",
    navCTA: "Get in touch",

    // Hero
    heroBadge: "Available for collaboration",
    heroRole: "Web Developer & IT Student",
    heroTagline:
      "Information Technology student building useful, simple, and enjoyable web experiences.",
    heroCTA: "View my work",

    // About
    aboutLabel: "About me",
    aboutHeading: "Started from curiosity, stayed because I love building.",
    aboutHighlight: "stayed",
    aboutP1: "an active Information Technology student at Universitas Jember, based in",
    aboutP1b: "I'm currently deepening my web development skills and love understanding how technology helps solve everyday problems.",
    aboutP2: "I've worked with Python, C#, JavaScript, HTML, and CSS. The journey is still long, and I enjoy the process: trying, building, then learning from everything I create.",

    // Projects
    projectsLabel: "Work",
    projectsHeading: "Selected work",
    projectsGithub: "See all on GitHub",
    projectsView: "View project",

    // Contact
    contactLabel: "Contact",
    contactHeading1: "Got an idea?",
    contactHeading2: "Let's talk.",
    contactSub: "Open to internships, collaboration projects, or just a good conversation about the web.",
    contactEmail: "Send email",
    contactCopy: "Copy email",
    contactCopied: "✓ Copied!",

    // Footer
    footerBuilt: "Built with Next.js & Framer Motion",
  },
};
