// app/layout.tsx
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://adv-fernanda-gemima.onrender.com"),
  title: {
    default:
      "Advogada Fernanda Gemima | Direito Empresarial, Eleitoral e Trabalhista em Cabreúva",
    template: "%s | Fernanda Gemima",
  },
  description:
    "Advogada em Cabreúva (SP) especializada em Direito Empresarial, Eleitoral e Trabalhista. Atendimento presencial e online com foco em consultoria e prevenção.",
  keywords: [
    "Fernanda",
    "Gemima",
    "Fernanda Gemima",
    "Dra. Fernanda",
    "Advogada",
    "Direito Empresarial",
    "Direito Eleitoral",
    "Direito Trabalhista",
    "Cabreúva",
    "Cabreuva",
    "Advocacia Cabreúva",
    "Consultoria Jurídica",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Advogada Fernanda Gemima",
    description:
      "Direito Empresarial, Eleitoral e Trabalhista em Cabreúva. Atendimento presencial e online.",
    url: "/",
    siteName: "Fernanda Gemima",
    locale: "pt_BR",
    images: [
      {
        url: "/banner-fernanda.jpg",
        width: 1200,
        height: 630,
        alt: "Fernanda Gemima - Advocacia e Consultoria Jurídica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Advogada Fernanda Gemima",
    description:
      "Direito Empresarial, Eleitoral e Trabalhista em Cabreúva.",
    images: ["/banner-fernanda.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <Script
          id="schema-legal-service"
          type="application/ld+json"
          strategy="beforeInteractive"
        >
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LegalService",
            name: "Dra. Fernanda Gemima",
            url: "/",
            image: "/logo-fernanda.jpg",
            telephone: "+55 11 99507-6511",
            areaServed: "Cabreúva/SP e Online",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Cabreúva",
              addressRegion: "SP",
              addressCountry: "BR",
            },
            sameAs: ["https://instagram.com/fernandagemima.adv"],
          })}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
