"use client";

import { useState, type FormEvent } from "react";
import {
  User,
  Phone,
  Mail,
  Briefcase,
  Rocket,
  CheckCircle2,
  Lock,
  type LucideIcon,
} from "lucide-react";

type FormState = {
  nama: string;
  whatsapp: string;
  email: string;
  formasi: string;
};

const initialState: FormState = {
  nama: "",
  whatsapp: "",
  email: "",
  formasi: "",
};

export default function RegistrationForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (key: keyof FormState) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    // Simulate request — replace with real API integration later.
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(initialState);
    setSubmitted(false);
  };

  return (
    <section
      id="daftar"
      className="relative bg-navy-gradient py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-30 [background-size:40px_40px]"
      />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mx-auto max-w-xl text-center text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-accent-200 backdrop-blur-sm sm:text-sm">
            <Lock className="h-3.5 w-3.5" />
            Pendaftaran Aman &amp; Gratis
          </span>
          <h2 className="mt-5 text-balance text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl">
            Amankan Kuota Tryout Berbasis AI Anda Hari Ini!
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-base text-white/80 sm:text-lg">
            Isi data di bawah ini untuk langsung mendapatkan akses ke
            dashboard AI Coach CPNS.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:mt-10 sm:p-8 md:p-10">
          {submitted ? (
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" strokeWidth={2.25} />
              </div>
              <h3 className="mt-4 text-xl font-bold text-navy-900 sm:text-2xl">
                Pendaftaran Berhasil!
              </h3>
              <p className="mt-2 max-w-sm text-sm text-navy-800/75 sm:text-base">
                Tim kami akan menghubungi{" "}
                <span className="font-semibold text-navy-900">
                  {form.nama || "Anda"}
                </span>{" "}
                via WhatsApp dalam waktu 1×24 jam untuk mengaktifkan akses
                dashboard.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center justify-center rounded-xl border border-navy-200 px-5 py-2.5 text-sm font-semibold text-navy-800 transition hover:border-navy-300 hover:bg-navy-50"
              >
                Daftarkan Akun Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Field
                id="nama"
                label="Nama Lengkap (Sesuai KTP)"
                icon={User}
                required
              >
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={form.nama}
                  onChange={(e) => handleChange("nama")(e.target.value)}
                  className="peer w-full rounded-xl border border-navy-200 bg-white px-11 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent-200/60 sm:text-base"
                />
              </Field>

              <Field
                id="whatsapp"
                label="Nomor WhatsApp (Aktif)"
                icon={Phone}
                required
              >
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="Contoh: 0812xxxxxxxx"
                  value={form.whatsapp}
                  onChange={(e) => handleChange("whatsapp")(e.target.value)}
                  className="peer w-full rounded-xl border border-navy-200 bg-white px-11 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent-200/60 sm:text-base"
                />
              </Field>

              <Field id="email" label="Alamat Email" icon={Mail} required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="nama@email.com"
                  value={form.email}
                  onChange={(e) => handleChange("email")(e.target.value)}
                  className="peer w-full rounded-xl border border-navy-200 bg-white px-11 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent-200/60 sm:text-base"
                />
              </Field>

              <Field
                id="formasi"
                label="Target Formasi / Instansi"
                icon={Briefcase}
                optional
              >
                <input
                  id="formasi"
                  name="formasi"
                  type="text"
                  placeholder="Contoh: Pranata Komputer - Pemprov"
                  value={form.formasi}
                  onChange={(e) => handleChange("formasi")(e.target.value)}
                  className="peer w-full rounded-xl border border-navy-200 bg-white px-11 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent-200/60 sm:text-base"
                />
              </Field>

              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-base font-bold text-white shadow-soft transition hover:bg-accent-600 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300/60 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <Rocket className="h-5 w-5" />
                    Buat Akun &amp; Akses Tryout Sekarang
                  </>
                )}
              </button>

              <p className="pt-1 text-center text-xs text-navy-800/60">
                Dengan mendaftar, Anda menyetujui bahwa data ini digunakan
                untuk aktivasi akun AI Coach CPNS.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  id: string;
  label: string;
  icon: LucideIcon;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
};

function Field({
  id,
  label,
  icon: Icon,
  required,
  optional,
  children,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center justify-between text-sm font-semibold text-navy-900"
      >
        <span>
          {label}
          {required && <span className="ml-0.5 text-accent-600">*</span>}
        </span>
        {optional && (
          <span className="text-xs font-medium text-navy-400">Opsional</span>
        )}
      </label>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400"
          strokeWidth={2}
        />
        {children}
      </div>
    </div>
  );
}
