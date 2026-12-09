"use client";

import { useTema } from "@/lib/storage";

/** Botón sol/luna para alternar tema. Claro por defecto, se recuerda. */
export default function ThemeToggle({
  className = "",
}: {
  className?: string;
}) {
  const { tema, alternar, hidratado } = useTema();
  const oscuro = tema === "oscuro";
  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      aria-pressed={hidratado ? oscuro : undefined}
      className={`flex h-11 w-11 items-center justify-center rounded-full text-tinta/60 transition-colors hover:text-tinta ${className}`}
    >
      {oscuro ? (
        // Sol (para volver a claro)
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        // Luna (para ir a oscuro)
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  );
}
