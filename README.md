# AI Coach CPNS — Landing Page

Landing page resmi untuk **AI Coach CPNS**, platform tryout berbasis Artificial Intelligence yang membantu calon ASN lulus seleksi CPNS 2026 tanpa harus belajar seharian.

Dirancang khusus untuk honorer, pekerja penuh waktu, dan profesional sibuk — belajar lebih cerdas, hemat waktu, dan langsung fokus pada titik lemah Anda.

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) untuk styling utility-first
- [Lucide React](https://lucide.dev/) untuk ikon
- Mobile-first responsive layout

## Getting Started

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Production Build

```bash
npm run build
npm run start
```

## Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout (font, metadata)
│   ├── page.tsx         # Landing page entrypoint
│   └── globals.css      # Tailwind base + global styles
└── components/
    ├── Hero.tsx
    ├── Problem.tsx
    ├── Features.tsx
    ├── RegistrationForm.tsx
    └── Footer.tsx
```

## Brand Palette

| Token       | Hex       | Penggunaan                              |
| ----------- | --------- | --------------------------------------- |
| `navy-900`  | `#0c1f3d` | Background utama, teks heading          |
| `navy-950`  | `#081429` | Footer, gradien hero                    |
| `accent`    | `#F97316` | CTA, highlight, badge                   |
| `white`     | `#ffffff` | Background section terang, kartu form   |
