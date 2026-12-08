import type { Carta } from "./types";
import { ORDEN_NIVEL } from "./types";

/** Fisher–Yates: baraja una copia sin mutar el original. */
export function barajar<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Construye el mazo de una sesión:
 *  - Respeta la intimidad creciente: ligero → medio → profundo.
 *  - Baraja dentro de cada nivel (sin repetir cartas en la sesión).
 *  - Prioriza cartas no vistas antes que las ya vistas en sesiones pasadas.
 */
export function construirMazo(cartas: Carta[], vistas: Set<string>): Carta[] {
  const porNivel: Record<number, Carta[]> = { 0: [], 1: [], 2: [] };
  for (const c of cartas) porNivel[ORDEN_NIVEL[c.nivel]].push(c);

  const ordenarNivel = (grupo: Carta[]) => {
    const noVistas = barajar(grupo.filter((c) => !vistas.has(c.id)));
    const yaVistas = barajar(grupo.filter((c) => vistas.has(c.id)));
    return [...noVistas, ...yaVistas];
  };

  return [
    ...ordenarNivel(porNivel[0]),
    ...ordenarNivel(porNivel[1]),
    ...ordenarNivel(porNivel[2]),
  ];
}
