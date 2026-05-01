import { Quote, Star, Trophy } from "lucide-react";

type Testimonial = {
  name: string;
  initials: string;
  formasi: string;
  instansi: string;
  location: string;
  quote: string;
  avatarBg: string;
  avatarText: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Annisa Rahmawati",
    initials: "AR",
    formasi: "Analis Kebijakan Ahli Pertama",
    instansi: "Kementerian Keuangan",
    location: "Jakarta",
    quote:
      "Sebagai honorer dengan jam kerja padat, saya cuma sempat belajar 1–2 jam per malam. AI Coach langsung tunjukkan TIU saya lemah di silogisme. Setelah 3 minggu fokus di sana, skor SKD saya tembus 412. Alhamdulillah lulus tahap akhir.",
    avatarBg: "bg-accent-100",
    avatarText: "text-accent-700",
  },
  {
    name: "Dimas Pratama",
    initials: "DP",
    formasi: "Pranata Komputer Ahli Pertama",
    instansi: "Pemprov Jawa Tengah",
    location: "Semarang",
    quote:
      "Tryout biasa skor saya stuck di 320-an selama berbulan-bulan. Begitu pakai AI Coach, baru sadar TWK saya bocor di soal Bela Negara. Latihan terarah selama 6 minggu, akhirnya SKD 401, SKB lancar, sekarang sudah NIP.",
    avatarBg: "bg-navy-100",
    avatarText: "text-navy-800",
  },
  {
    name: "Siti Nurhaliza",
    initials: "SN",
    formasi: "Guru Bahasa Indonesia Ahli Pertama",
    instansi: "Kemendikbudristek",
    location: "Surabaya",
    quote:
      "Saya guru honorer dengan 2 anak balita. Belajar konvensional benar-benar tidak realistis. Sistem AI-nya membagi porsi latihan otomatis sesuai kelemahan saya — efisiensi belajar berasa naik 3x lipat. Lulus formasi P3K 2025.",
    avatarBg: "bg-emerald-100",
    avatarText: "text-emerald-700",
  },
  {
    name: "Reza Maulana",
    initials: "RM",
    formasi: "Auditor Ahli Pertama",
    instansi: "BPK RI",
    location: "Bandung",
    quote:
      "Yang bikin saya kaget itu simulasi CAT-nya — tampilan, countdown, sampai pembagian sesi mirip persis ujian asli BKN. Hari-H nggak grogi sama sekali karena sudah terbiasa. Skor SKD 415, SKB 87, lolos formasi pusat.",
    avatarBg: "bg-sky-100",
    avatarText: "text-sky-700",
  },
  {
    name: "Putri Wulandari",
    initials: "PW",
    formasi: "Penyuluh Kesehatan Masyarakat",
    instansi: "Kemenkes RI",
    location: "Yogyakarta",
    quote:
      "Pembahasan soalnya ringkas tapi nendang, bahasa kayak ngobrol sama teman. Materi HOTS yang biasanya bikin pusing jadi terasa logis. Dari yang sebelumnya sempat menyerah, akhirnya saya lolos di percobaan kedua.",
    avatarBg: "bg-violet-100",
    avatarText: "text-violet-700",
  },
  {
    name: "Bagus Hermawan",
    initials: "BH",
    formasi: "Penyuluh Pertanian Ahli Pertama",
    instansi: "Kementerian Pertanian",
    location: "Malang",
    quote:
      "Sudah 3x ikut CPNS dan selalu mentok di TIU. Coba AI Coach 2 bulan, AI-nya tahu saya lemah di analitik & deret. Latihan ekstra di topik itu bikin SKD saya naik 60 poin. Tahun ini akhirnya pakai seragam coklat.",
    avatarBg: "bg-amber-100",
    avatarText: "text-amber-700",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700 sm:text-sm">
            <Trophy className="h-4 w-4" />
            Cerita Alumni Lulus CPNS / PNS
          </span>
          <h2 className="mt-5 text-balance text-2xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-3xl md:text-4xl">
            Mereka Sudah Bertransformasi Dari{" "}
            <span className="text-accent-600">Honorer Jadi NIP</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-base text-navy-800/75 sm:text-lg">
            Ribuan peserta sudah membuktikan: belajar terarah berbasis AI jauh
            lebih cepat membuahkan hasil. Berikut beberapa cerita mereka.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="relative flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent-200 hover:shadow-soft sm:p-7"
            >
              <Quote
                className="absolute right-5 top-5 h-7 w-7 text-accent-200"
                strokeWidth={2}
                aria-hidden
              />

              <div
                className="flex items-center gap-1 text-accent-500"
                aria-label="Rating 5 dari 5 bintang"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-current"
                    strokeWidth={0}
                  />
                ))}
              </div>

              <p className="mt-4 grow text-sm leading-relaxed text-navy-800/85 sm:text-[15px]">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-navy-100 pt-5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${t.avatarBg} ${t.avatarText}`}
                  aria-hidden
                >
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-navy-900">
                    {t.name}
                  </p>
                  <p className="truncate text-xs text-navy-800/70">
                    {t.formasi}
                  </p>
                  <p className="truncate text-xs font-medium text-accent-700">
                    {t.instansi} · {t.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-3 rounded-2xl border border-navy-100 bg-navy-50/60 p-5 text-center sm:mt-14 sm:gap-6 sm:p-7">
          <Stat value="12.480+" label="Peserta Aktif" />
          <Stat value="91%" label="Lulus Passing Grade SKD" />
          <Stat value="4.9 / 5" label="Rating Alumni" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
        {value}
      </p>
      <p className="mt-1 text-[11px] font-medium text-navy-800/70 sm:text-sm">
        {label}
      </p>
    </div>
  );
}
