"use client";

import { useCallback, useEffect, useState } from "react";

const PREFIJO = "entrenos:v1:";

function leer<T>(clave: string, inicial: T): T {
  if (typeof window === "undefined") return inicial;
  try {
    const raw = window.localStorage.getItem(PREFIJO + clave);
    return raw ? (JSON.parse(raw) as T) : inicial;
  } catch {
    return inicial;
  }
}

function escribir<T>(clave: string, valor: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
  } catch {
    /* almacenamiento lleno o bloqueado — ignorar */
  }
}

/** Estado persistido en localStorage, hidratado tras el montaje (evita mismatch SSR). */
export function usePersistente<T>(clave: string, inicial: T) {
  const [valor, setValor] = useState<T>(inicial);
  const [hidratado, setHidratado] = useState(false);

  useEffect(() => {
    setValor(leer(clave, inicial));
    setHidratado(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave]);

  const set = useCallback(
    (actualizar: T | ((prev: T) => T)) => {
      setValor((prev) => {
        const siguiente =
          typeof actualizar === "function"
            ? (actualizar as (p: T) => T)(prev)
            : actualizar;
        escribir(clave, siguiente);
        return siguiente;
      });
    },
    [clave],
  );

  return { valor, set, hidratado } as const;
}

// --- Helpers de dominio -----------------------------------------------------

export function useVistas(deckId: string) {
  const { valor, set, hidratado } = usePersistente<string[]>(
    `vistas:${deckId}`,
    [],
  );
  const marcarVista = useCallback(
    (id: string) => set((prev) => (prev.includes(id) ? prev : [...prev, id])),
    [set],
  );
  const reiniciar = useCallback(() => set([]), [set]);
  return { vistas: valor, marcarVista, reiniciar, hidratado } as const;
}

export type Tema = "claro" | "oscuro";

/** Tema de la app (claro por defecto). Se recuerda entre sesiones. */
export function useTema() {
  const { valor, set, hidratado } = usePersistente<Tema>("tema", "claro");
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle(
      "tema-oscuro",
      valor === "oscuro",
    );
  }, [valor]);
  const alternar = useCallback(
    () => set((prev) => (prev === "oscuro" ? "claro" : "oscuro")),
    [set],
  );
  return { tema: valor, alternar, hidratado } as const;
}

/**
 * Preferencia global: incluir cartas de tipo "reto" en los mazos.
 * Encendida por defecto (el diseño original ya mezclaba retos). Se recuerda
 * entre sesiones y aplica a todos los decks.
 */
export function useRetos() {
  const { valor, set, hidratado } = usePersistente<boolean>(
    "incluirRetos",
    true,
  );
  return {
    incluirRetos: valor,
    setIncluirRetos: set,
    hidratado,
  } as const;
}

export function useFavoritas() {
  const { valor, set, hidratado } = usePersistente<string[]>("favoritas", []);
  const alternar = useCallback(
    (id: string) =>
      set((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      ),
    [set],
  );
  const esFavorita = useCallback((id: string) => valor.includes(id), [valor]);
  return { favoritas: valor, alternar, esFavorita, hidratado } as const;
}
