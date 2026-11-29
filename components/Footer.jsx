import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-midnight text-paper/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-paper/15 px-5 py-6 text-sm">
        <span>© 2026 {site.fullName}</span>
        <span>Dibangun dengan Next.js, Tailwind, dan Framer Motion</span>
      </div>
    </footer>
  );
}
