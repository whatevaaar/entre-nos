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

/** Inserta cada elemento de `extra` en una posición al azar de `base`, sin tocar el orden de `base`. */
function intercalar<T>(base: T[], extra: T[]): T[] {
  const out = [...base];
  for (const item of extra) {
    const pos = Math.floor(Math.random() * (out.length + 1));
    out.splice(pos, 0, item);
  }
  return out;
}

/**
 * Reconstruye el mazo a media sesión (p. ej. al activar/desactivar cartas +18 o
 * retos) SIN perder la posición actual:
 *  - Conserva intactas las cartas ya pasadas y la carta actual (`slice(0, indice+1)`).
 *  - De lo que queda, descarta lo que ya no pertenece a la nueva base (toggle OFF).
 *  - Mezcla las cartas nuevas (toggle ON) dentro de su mismo nivel en la cola.
 *  - Nunca reaparecen cartas ya vistas: las nuevas se filtran contra `vistas`.
 * Devuelve el mazo nuevo y el mismo `indice` (la posición no cambia).
 */
export function reconstruirMazo(
  base: Carta[],
  mazoActual: Carta[],
  indice: number,
  vistas: Set<string>,
): { mazo: Carta[]; indice: number } {
  const corte = Math.min(indice + 1, mazoActual.length);
  const prefijo = mazoActual.slice(0, corte);
  const idsPrefijo = new Set(prefijo.map((c) => c.id));
  const idsEnMazo = new Set(mazoActual.map((c) => c.id));
  const idsBase = new Set(base.map((c) => c.id));

  // Lo que queda por ver, en su orden, quitando lo que ya no está en la base.
  const colaActual = mazoActual.slice(corte).filter((c) => idsBase.has(c.id));

  // Cartas nuevas de la base que no estaban en el mazo y que no se han visto.
  const nuevas = base.filter(
    (c) => !idsEnMazo.has(c.id) && !vistas.has(c.id) && !idsPrefijo.has(c.id),
  );

  const colaNivel: Record<number, Carta[]> = { 0: [], 1: [], 2: [] };
  for (const c of colaActual) colaNivel[ORDEN_NIVEL[c.nivel]].push(c);
  const nuevasNivel: Record<number, Carta[]> = { 0: [], 1: [], 2: [] };
  for (const c of nuevas) nuevasNivel[ORDEN_NIVEL[c.nivel]].push(c);

  const cola: Carta[] = [];
  for (const lvl of [0, 1, 2]) {
    cola.push(...intercalar(colaNivel[lvl], barajar(nuevasNivel[lvl])));
  }

  return { mazo: [...prefijo, ...cola], indice };
}
