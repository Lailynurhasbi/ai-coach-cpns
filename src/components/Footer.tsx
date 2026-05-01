import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto max-w-4xl px-5 py-14 text-center sm:px-8 sm:py-20">
        <h2 className="text-balance text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl">
          Waktu Anda Terlalu Berharga Untuk Metode Belajar yang Salah.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-base text-white/75 sm:text-lg">
          Biarkan AI Coach CPNS memandu perjalanan Anda menuju{" "}
          <span className="font-semibold text-accent-300">NIP 2026</span>.
        </p>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-center text-xs text-white/60 sm:flex-row sm:px-8 sm:text-sm">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-navy-900">
              <Sparkles className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="font-semibold text-white/90">
              AI Coach <span className="text-accent-300">CPNS</span>
            </span>
          </div>
          <p>© 2026 AI Coach CPNS. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
