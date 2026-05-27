import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Curso Gratis de Inversiones | Invirtiendo Bien",
  description: "Aprende las bases para analizar acciones, entender el mercado y tomar decisiones con una estrategia más clara.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, padding: 0, background: "#0A0A0A" }}>{children}</body>
    </html>
  );
}
