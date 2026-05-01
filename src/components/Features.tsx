import { Bot, Flame, Timer, BookCheck, type LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: Bot,
    title: "AI Analytics: Fokus Pada Titik Lemah Anda",
    description:
      "Teknologi AI kami menganalisa hasil ujian Anda, mendeteksi materi yang sering salah, dan memberikan porsi latihan ekstra di sana.",
  },
  {
    icon: Flame,
    title: "100% Soal HOTS & Sesuai Kisi-Kisi",
    description:
      "Bank soal kami selalu di-update agar Anda terbiasa menjebol soal High Order Thinking Skills yang sering mengecoh.",
  },
  {
    icon: Timer,
    title: "Simulasi CAT Persis Ujian Asli",
    description:
      "Latih mental dan manajemen waktu. Tampilan, sistem countdown, dan vibe dibuat menyerupai sistem CAT resmi BKN.",
  },
  {
    icon: BookCheck,
    title: "Pembahasan Cepat & Mudah Dimengerti",
    description:
      "Dilengkapi penjelasan detail, bahasa mudah dicerna, dan rangkuman materi pendukung.",
  },
];

export default function Features() {
  return (
    <section className="relative bg-navy-50/60 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-navy-900/5 px-4 py-1.5 text-xs font-semibold text-navy-800 sm:text-sm">
            Fitur Unggulan
          </span>
          <h2 className="mt-5 text-balance text-2xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-3xl md:text-4xl">
            Belajar Cerdas, Bukan Sekadar Lama
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-base text-navy-800/75 sm:text-lg">
            Empat keunggulan AI Coach CPNS yang membuat persiapan ujian Anda
            jauh lebih efisien.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:gap-7">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group relative rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent-200 hover:shadow-soft sm:p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white shadow-soft transition group-hover:bg-accent">
                <Icon className="h-6 w-6" strokeWidth={2.25} />
              </div>
              <h3 className="mt-5 text-lg font-bold leading-snug text-navy-900 sm:text-xl">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-800/75 sm:text-base">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
