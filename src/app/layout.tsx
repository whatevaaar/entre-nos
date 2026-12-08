import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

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
  title: "Entre Nos — cartas para conocerse mejor",
  description:
    "Un mazo de preguntas para que amigos y parejas se conozcan de verdad. Se juega en persona, con un solo teléfono.",
  applicationName: "Entre Nos",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Entre Nos",
  },
  icons: {
    icon: "/icono.svg",
    apple: "/icono.svg",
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
