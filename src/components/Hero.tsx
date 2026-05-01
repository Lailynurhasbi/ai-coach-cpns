import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, BadgeCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 [background-size:40px_40px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-navy-400/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-32">
        <nav className="mb-10 flex items-center justify-between sm:mb-16">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-navy-900 shadow-soft">
              <Sparkles className="h-5 w-5" strokeWidth={2.5} />
            </div>
            <span className="text-base font-bold tracking-tight sm:text-lg">
              AI Coach <span className="text-accent-300">CPNS</span>
            </span>
          </div>
          <Link
            href="#daftar"
            className="hidden rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/90 transition hover:border-white/40 hover:text-white sm:inline-block"
          >
            Daftar
          </Link>
        </nav>

        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-accent-200 backdrop-blur-sm sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
            </span>
            Terobosan Baru Persiapan CPNS 2026
          </span>

          <h1 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Lulus CPNS 2026 Tanpa Harus{" "}
            <span className="text-white">Belajar Seharian.</span>{" "}
            <span className="bg-gradient-to-r from-accent-300 to-accent-500 bg-clip-text text-transparent">
              Biarkan AI Menganalisa Kelemahanmu!
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-white/80 sm:text-lg">
            Dirancang khusus untuk honorer, pekerja penuh waktu, dan
            profesional sibuk. Belajar lebih cerdas, hemat waktu, dan langsung
            fokus perbaiki titik lemah Anda dengan simulasi CAT berbasis{" "}
            <span className="font-semibold text-white">
              Artificial Intelligence
            </span>
            .
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row">
            <Link
              href="#daftar"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-base font-bold text-white shadow-soft transition hover:bg-accent-600 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300/50 sm:w-auto sm:px-8"
            >
              Mulai Simulasi &amp; Cek Kelemahan Saya Sekarang
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/70 sm:mt-10 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-accent-300" />
              Sesuai Kisi-Kisi BKN
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4 text-accent-300" />
              Bank Soal HOTS
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-accent-300" />
              Powered by AI
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
