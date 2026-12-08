import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import { SITE_URL } from "@/lib/seo";

// Grotesca de alto contraste y peso fuerte: el carácter joven y punchy del mazo.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Entre Nos — preguntas para conocerse de verdad",
    template: "%s | Entre Nos",
  },
  description:
    "Mazos de preguntas para que amigos, parejas y familia se conozcan de verdad. Gratis, sin registro y para jugar en persona con un solo teléfono.",
  applicationName: "Entre Nos",
  keywords: [
    "preguntas para conocer a alguien",
    "preguntas para parejas",
    "preguntas para una primera cita",
    "preguntas profundas",
    "preguntas para romper el hielo",
    "dinámicas para la familia",
    "juego de preguntas",
  ],
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/" },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Entre Nos",
  },
  icons: {
    icon: "/icono.svg",
    apple: "/icono.svg",
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Entre Nos",
    title: "Entre Nos — preguntas para conocerse de verdad",
    description:
      "Mazos de preguntas para que amigos, parejas y familia se conozcan de verdad. Gratis y para jugar en persona.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Entre Nos — preguntas para conocerse de verdad",
    description:
      "Mazos de preguntas para conocerse de verdad. Gratis y para jugar en persona.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4ECDA",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX" className={`${archivo.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <ServiceWorkerRegister />
        <Analytics />
      </body>
    </html>
  );
}
