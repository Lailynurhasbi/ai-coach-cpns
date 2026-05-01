import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck, Sparkles } from "lucide-react";

const REGISTER_URL = "https://aicoachcpns.vercel.app/auth";

export default function RegisterCTA() {
  return (
    <section
      id="daftar"
      className="relative overflow-hidden bg-navy-gradient py-20 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-30 [background-size:40px_40px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-32 h-72 w-72 rounded-full bg-navy-400/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-5 text-center text-white sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-accent-200 backdrop-blur-sm sm:text-sm">
          <Lock className="h-3.5 w-3.5" />
          Pendaftaran Aman &amp; Gratis
        </span>

        <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl">
          Amankan Kuota Tryout Berbasis AI{" "}
          <span className="bg-gradient-to-r from-accent-300 to-accent-500 bg-clip-text text-transparent">
            Anda Hari Ini!
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-balance text-base text-white/80 sm:text-lg">
          Klik tombol di bawah ini untuk membuat akun &amp; langsung mengakses
          dashboard AI Coach CPNS.
        </p>

        <div className="relative mt-12 flex justify-center sm:mt-16">
          <span
            aria-hidden
            className="absolute inset-0 -z-10 mx-auto h-full w-full max-w-md animate-pulse rounded-full bg-accent/40 blur-3xl"
          />

          <Link
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 rounded-2xl bg-accent px-8 py-5 text-base font-bold text-white shadow-[0_20px_60px_-15px_rgba(249,115,22,0.6)] ring-1 ring-accent-400/40 transition hover:scale-[1.02] hover:bg-accent-600 hover:shadow-[0_25px_70px_-10px_rgba(249,115,22,0.75)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300/60 active:scale-[0.99] sm:px-10 sm:py-6 sm:text-lg md:text-xl"
          >
            <Sparkles
              className="h-5 w-5 sm:h-6 sm:w-6"
              strokeWidth={2.25}
              aria-hidden
            />
            Buat Akun &amp; Akses Tryout Sekarang
            <ArrowRight
              className="h-5 w-5 transition group-hover:translate-x-1 sm:h-6 sm:w-6"
              strokeWidth={2.25}
              aria-hidden
            />
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/65 sm:mt-10 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-accent-300" />
            Tanpa Biaya Pendaftaran
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-accent-300" />
            Akses Instan ke Dashboard
          </span>
        </div>

        <p className="mt-10 text-xs text-white/55 sm:text-sm">
          Akan dibuka di tab baru &middot;{" "}
          <span className="font-mono text-white/70">
            aicoachcpns.vercel.app/auth
          </span>
        </p>
      </div>
    </section>
  );
}
