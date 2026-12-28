import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MY BUSINESS AI",
  description: "Votre entreprise. Votre intelligence. Votre croissance."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}