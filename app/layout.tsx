// app/layout.tsx
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Dra. Fernanda Gemima | Advocacia e Consultoria Jurídica",
  description:
    "Atuação jurídica nas áreas Empresarial, Eleitoral e Trabalhista. Estratégia e prevenção no mundo jurídico online e presencial.",
  keywords: [
    "Advocacia",
    "Consultoria Jurídica",
    "Direito Empresarial",
    "Direito Eleitoral",
    "Direito Trabalhista",
    "Cabreúva",
    "Advogada",
  ],
  alternates: { canonical: "/" },
  // Removido: viewport (já exportado acima)
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
