"use client";

import { track } from "@vercel/analytics";

/**
 * Botón de propina "Cómprame una cerveza".
 *
 * 👉 Cambia CERVEZA_URL por tu liga real (Buy Me a Coffee, Ko-fi, Mercado Pago,
 *    PayPal.me, etc.). Mientras esté vacío, el botón no se muestra en producción.
 */
const CERVEZA_URL = "https://buymeacoffee.com/emilianohil";

export default function CervezaButton({
  className = "",
  origen = "home",
}: {
  className?: string;
  /** De dónde salió el clic (para medir el embudo en Vercel Analytics). */
  origen?: string;
}) {
  const placeholder = !CERVEZA_URL || CERVEZA_URL.includes("tu-usuario");

  if (placeholder) {
    if (process.env.NODE_ENV !== "production") {
      return (
        <span
          className={`inline-flex items-center gap-2 rounded-full border border-dashed border-black/20 px-4 py-2.5 font-display text-sm font-bold text-tinta/70 ${className}`}
        >
          🍺 Cómprame una cerveza
          <span className="font-sans text-[0.6rem] font-normal text-tinta/40">
            (pon tu liga)
          </span>
        </span>
      );
    }
    return null;
  }

  return (
    <a
      href={CERVEZA_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("cafe_click", { origen })}
      className={`inline-flex items-center gap-2 rounded-full bg-[#E39A17] px-5 py-2.5 font-display text-sm font-extrabold text-[#2A1500] shadow-carta transition-transform active:scale-95 ${className}`}
    >
      🍺 Cómprame una cerveza
    </a>
  );
}
