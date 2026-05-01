import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Coach CPNS — Lulus CPNS 2026 Tanpa Belajar Seharian",
  description:
    "Simulasi CAT berbasis AI untuk persiapan CPNS 2026. Dirancang untuk honorer, pekerja penuh waktu, dan profesional sibuk. Belajar lebih cerdas, fokus pada titik lemah Anda.",
  keywords: [
    "AI Coach CPNS",
    "Tryout CPNS 2026",
    "Simulasi CAT BKN",
    "Persiapan CPNS",
    "Belajar CPNS",
  ],
  openGraph: {
    title: "AI Coach CPNS — Lulus CPNS 2026 Tanpa Belajar Seharian",
    description:
      "Simulasi CAT berbasis AI yang menganalisa kelemahanmu. Belajar cerdas, hemat waktu, langsung lulus.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${sans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
