"use client";

import { useMemo } from "react";
import Link from "next/link";
import { DECKS } from "@/data/decks";
import { getCartas } from "@/lib/content";
import { useFavoritas } from "@/lib/storage";
import { ETIQUETA_TIPO } from "@/lib/types";
import type { Carta, DeckMeta } from "@/lib/types";
import ThemeToggle from "./ThemeToggle";

/** Índice id -> { carta, deck } de todas las cartas de todos los mazos. */
function useIndiceCartas() {
  return useMemo(() => {
    const map = new Map<string, { carta: Carta; deck: DeckMeta }>();
    for (const deck of DECKS) {
      for (const carta of getCartas(deck.id))
        map.set(carta.id, { carta, deck });
    }
    return map;
  }, []);
}

export default function FavoritasView() {
  const { favoritas, alternar, esFavorita, hidratado } = useFavoritas();
  const indice = useIndiceCartas();

  // Mantiene el orden en que se guardaron; ignora ids que ya no existan.
  const items = favoritas
    .map((id) => indice.get(id))
    .filter((x): x is { carta: Carta; deck: DeckMeta } => Boolean(x));

  return (
    <main className="bg-fieltro min-h-[100dvh] px-5 pb-16 pt-5">
      <div className="mx-auto w-full max-w-md">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-sans text-sm text-tinta/60 transition-colors hover:text-tinta"
            aria-label="Volver a los mazos"
          >
            <span aria-hidden>←</span> Mazos
          </Link>
          <p className="flex-1 truncate text-center font-display text-base font-extrabold leading-none text-tinta">
            Favoritas
          </p>
          <ThemeToggle className="-mr-1" />
        </div>

        {!hidratado ? null : items.length === 0 ? (
          <div className="mt-24 flex flex-col items-center text-center">
            <span className="text-4xl" aria-hidden>
              ♡
            </span>
            <h1 className="mt-4 font-display text-2xl font-black text-tinta">
              Aún no guardas favoritas
            </h1>
            <p className="mt-2 max-w-xs text-balance font-sans text-sm leading-relaxed text-tinta/60">
              Toca el corazón en una carta que te gustó y aquí la vas a
              encontrar para rejugarla cuando quieras.
            </p>
            <Link
              href="/"
              className="mt-6 h-12 rounded-full border border-black/15 px-8 py-3 font-sans text-tinta/70 transition-colors hover:text-tinta"
            >
              Ir a los mazos
            </Link>
          </div>
        ) : (
          <>
            <p className="mb-4 mt-5 font-sans text-xs text-tinta/50">
              {items.length} {items.length === 1 ? "carta" : "cartas"} guardadas
            </p>
            <ul className="flex flex-col gap-3">
              {items.map(({ carta, deck }) => {
                const etiqueta = ETIQUETA_TIPO[carta.tipo];
                return (
                  <li
                    key={carta.id}
                    className="relative overflow-hidden rounded-2xl border p-4 pr-12"
                    style={{
                      backgroundColor: `${deck.colors.papel}3d`,
                      borderColor: `${deck.colors.ui}80`,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="font-display text-[0.65rem] font-bold uppercase tracking-wider"
                        style={{ color: deck.colors.ui }}
                      >
                        {deck.nombre}
                      </span>
                      {etiqueta && (
                        <span className="font-display text-[0.6rem] font-bold uppercase tracking-wider text-tinta/40">
                          · {etiqueta}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 font-display text-[0.98rem] font-semibold leading-snug text-tinta">
                      {carta.texto}
                    </p>
                    <button
                      type="button"
                      onClick={() => alternar(carta.id)}
                      aria-label="Quitar de favoritas"
                      className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-xl transition-colors"
                      style={{
                        color: esFavorita(carta.id)
                          ? deck.colors.ui
                          : "rgba(42,35,32,0.4)",
                      }}
                    >
                      {esFavorita(carta.id) ? "♥" : "♡"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
