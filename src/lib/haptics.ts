/** Vibración háptica suave si el dispositivo y las preferencias lo permiten. */
export function vibrar(patron: number | number[] = 12): void {
  if (typeof window === "undefined") return;
  const reduce = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduce) return;
  try {
    navigator.vibrate?.(patron);
  } catch {
    /* algunos navegadores lanzan si no hay gesto de usuario — ignorar */
  }
}
