import { skills, site } from "@/data/site";

export default function About() {
  return (
    <section id="tentang" className="border-t border-midnight/10 bg-sea/30">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[1.1fr_1fr] md:py-32">
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Berangkat dari rasa ingin tahu, bertahan karena suka membuat.
          </h2>
        </div>
        <div className="space-y-6 text-base leading-relaxed text-slate">
          <p>
            Saya mahasiswa aktif Teknologi Informasi di Universitas Jember, tinggal di {site.location}. Saat ini saya
            memperdalam pengembangan web dan senang memahami bagaimana teknologi membantu menyelesaikan masalah
            sehari-hari.
          </p>
          <p>
            Saya sudah belajar Python, C#, JavaScript, HTML, dan CSS. Perjalanannya masih panjang, dan saya menikmati
            prosesnya: mencoba, membuat, lalu belajar dari setiap hal yang saya bangun.
          </p>
          <dl className="space-y-5 border-t border-midnight/15 pt-6">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-1 sm:grid-cols-[150px_1fr]">
                <dt className="text-sm font-semibold text-midnight">{s.group}</dt>
                <dd className="text-midnight">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
