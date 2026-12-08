import type { Carta, DeckMeta } from "./types";

// 👉 Cambia esto por tu dominio real cuando despliegues (sale en cada imagen
//    compartida; es tu anuncio gratis). Déjalo vacío para no mostrar liga.
export const DOMINIO = "entre-nos-pearl.vercel.app";

/**
 * Dibuja la carta actual en un canvas y la comparte como PNG (Web Share API en
 * móvil) o la descarga (desktop). Es la pieza de crecimiento: cada carta
 * compartida lleva el diseño + el dominio a WhatsApp/Stories. Sin backend.
 */
export async function compartirCarta(
  carta: Carta,
  deck: DeckMeta,
): Promise<"compartido" | "descargado" | "error"> {
  try {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "error";

    const { papel, tinta } = deck.colors;
    const pad = 96;

    // Fondo
    ctx.fillStyle = papel;
    ctx.fillRect(0, 0, W, H);

    // Brillo superior sutil
    const grad = ctx.createRadialGradient(W / 2, -120, 100, W / 2, 200, 900);
    grad.addColorStop(0, "rgba(255,255,255,0.28)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const fam = `800 %spx Archivo, "Arial Black", system-ui, sans-serif`;

    // Encabezado: nombre del deck
    ctx.fillStyle = tinta;
    ctx.font = fam.replace("%s", "34");
    ctx.textBaseline = "top";
    ctx.globalAlpha = 0.9;
    ctx.fillText(deck.nombre.toUpperCase(), pad, pad);
    ctx.globalAlpha = 1;

    // Pregunta: tamaño según largo, con ajuste de línea
    const largo = carta.texto.length;
    const size = largo > 170 ? 58 : largo > 110 ? 70 : 84;
    ctx.font = fam.replace("%s", String(size));
    const lineas = ajustarTexto(ctx, carta.texto, W - pad * 2);
    const lh = size * 1.14;
    const bloque = lineas.length * lh;
    let y = Math.max(pad + 140, (H - bloque) / 2 - 40);
    for (const linea of lineas) {
      ctx.fillText(linea, pad, y);
      y += lh;
    }

    // Pie: monograma + wordmark + dominio
    const pieY = H - pad - 56;
    ctx.fillStyle = tinta;
    ctx.beginPath();
    ctx.arc(pad + 28, pieY + 28, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = papel;
    ctx.font = fam.replace("%s", "30");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(deck.monograma, pad + 28, pieY + 30);

    ctx.fillStyle = tinta;
    ctx.textAlign = "left";
    ctx.font = fam.replace("%s", "32");
    ctx.fillText("ENTRE NOS", pad + 76, pieY + 12);
    if (DOMINIO) {
      ctx.globalAlpha = 0.55;
      ctx.font = `600 26px Inter, system-ui, sans-serif`;
      ctx.fillText(DOMINIO, pad + 76, pieY + 46);
      ctx.globalAlpha = 1;
    }
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    const blob: Blob | null = await new Promise((res) =>
      canvas.toBlob(res, "image/png"),
    );
    if (!blob) return "error";

    const file = new File([blob], "entre-nos.png", { type: "image/png" });
    const texto = DOMINIO
      ? `Esta carta nos tocó 👀 — Entre Nos · ${DOMINIO}`
      : "Esta carta nos tocó 👀 — Entre Nos";

    const nav = navigator as Navigator & {
      canShare?: (d: ShareData) => boolean;
    };
    if (nav.canShare && nav.canShare({ files: [file] })) {
      await navigator.share({ files: [file], text: texto });
      return "compartido";
    }

    // Fallback desktop: descarga
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "entre-nos.png";
    a.click();
    URL.revokeObjectURL(url);
    return "descargado";
  } catch {
    return "error";
  }
}

/** Parte un texto en líneas que caben en maxWidth, según la fuente ya seteada. */
function ajustarTexto(
  ctx: CanvasRenderingContext2D,
  texto: string,
  maxWidth: number,
): string[] {
  const palabras = texto.split(" ");
  const lineas: string[] = [];
  let actual = "";
  for (const palabra of palabras) {
    const prueba = actual ? `${actual} ${palabra}` : palabra;
    if (ctx.measureText(prueba).width > maxWidth && actual) {
      lineas.push(actual);
      actual = palabra;
    } else {
      actual = prueba;
    }
  }
  if (actual) lineas.push(actual);
  return lineas;
}
