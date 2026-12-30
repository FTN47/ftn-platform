import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ftn-platform.example"),
  title: {
    default: "FTN — Funding & Trading Network",
    template: "%s | FTN",
  },
  description:
    "FTN está construyendo una experiencia transparente para traders: programas, reglas claras y seguimiento del rendimiento.",
  applicationName: "FTN",
  keywords: ["FTN", "trading", "prop trading", "traders", "evaluación"],
  robots: { index: false, follow: false },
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
