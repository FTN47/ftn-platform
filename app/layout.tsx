import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ftn-platform.vercel.app"),
  title: {
    default: "FTN — Funding & Trading Network",
    template: "%s | FTN",
  },
  description:
    "FTN está construyendo una experiencia transparente para traders: programas, reglas claras y seguimiento del rendimiento.",
  applicationName: "FTN",
  keywords: ["FTN", "trading", "prop trading", "traders", "evaluación"],
  openGraph: {
    type: "website",
    siteName: "FTN",
    title: "FTN — Funding & Trading Network",
    description: "Una experiencia transparente para traders: reglas claras, evaluación responsable y seguimiento del progreso.",
    locale: "es_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "FTN — Funding & Trading Network",
    description: "Reglas claras. Disciplina. Progreso verificable.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080b12",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
