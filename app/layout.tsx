import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FTN — Funding & Trading Network",
  description: "FTN platform preview for traders.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
