import { AlertTriangle } from "lucide-react";

export default function Problem() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-4 py-1.5 text-xs font-semibold text-accent-700 sm:text-sm">
            <AlertTriangle className="h-4 w-4" />
            Masalah yang Sering Dihadapi
          </span>
          <h2 className="mt-5 text-balance text-2xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-3xl md:text-4xl">
            Sibuk Kerja Bikin Waktu Belajar CPNS Makin Menipis?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-base leading-relaxed text-navy-800/80 sm:text-lg">
            Kami paham kendala Anda. Pulang kerja sudah lelah, akhir pekan
            waktu untuk keluarga, dan akhirnya bingung harus mulai belajar
            dari mana. Mencoba tryout biasa tapi skor tidak ada kemajuan? Jika
            Anda tidak punya banyak waktu luang, metode belajar konvensional
            hanya akan membuat Anda kelelahan tanpa hasil yang pasti. Anda
            butuh strategi belajar yang akurat dan tepat sasaran.
          </p>
        </div>
      </div>
    </section>
  );
}
