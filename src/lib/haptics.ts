/**
 * Vibración háptica suave si el dispositivo y las preferencias lo permiten.
 *
 * Android/Chrome usan `navigator.vibrate`. Safari iOS NO lo soporta, pero desde
 * iOS 17.4 un control `<input switch>` emite un tick háptico del sistema al
 * alternarse: creamos uno oculto y lo togglamos como fallback. No hay garantía
 * en versiones viejas de iOS; ahí simplemente no pasa nada.
 */

let labelIOS: HTMLLabelElement | null = null;

function soportaVibrate(): boolean {
  return (
    typeof navigator !== "undefined" && typeof navigator.vibrate === "function"
  );
}

/**
 * Safari iOS 17.4+: al "clickear" un <label> ligado a un <input switch>, el
 * sistema alterna el control y emite su tick háptico. Debe llamarse dentro de
 * un gesto del usuario (lo está: voltear/avanzar nacen de un tap).
 */
function tickIOS(): void {
  if (typeof document === "undefined" || !document.body) return;
  if (!labelIOS) {
    const label = document.createElement("label");
    label.setAttribute("aria-hidden", "true");
    // Fuera de pantalla pero "clickeable" (display:none no dispara el háptico).
    label.style.cssText =
      "position:fixed;top:-100px;left:-100px;width:1px;height:1px;opacity:0;pointer-events:none;";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("switch", ""); // control switch nativo (iOS 17.4+)
    input.tabIndex = -1;
    label.appendChild(input);
    document.body.appendChild(label);
    labelIOS = label;
  }
  // Click real sobre el label → el switch se alterna y dispara el háptico.
  labelIOS.click();
}

export function vibrar(patron: number | number[] = 12): void {
  if (typeof window === "undefined") return;
  const reduce = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduce) return;
  try {
    if (soportaVibrate()) {
      navigator.vibrate?.(patron);
    } else {
      // Safari iOS y otros sin Vibration API: intento de háptico nativo.
      tickIOS();
    }
  } catch {
    /* algunos navegadores lanzan si no hay gesto de usuario — ignorar */
  }
}
