import type { Carta, DeckMeta } from "@/lib/types";
import { ETIQUETA_TIPO } from "@/lib/types";
import Motivo from "./Motivo";

const NIVEL_CORTO: Record<Carta["nivel"], string> = {
  ligero: "Ligero",
  medio: "Medio",
  profundo: "Profundo",
};

/**
 * Cara frontal: papel de color retro plano con la pregunta en tipografía
 * grande y bold, un motivo decorativo discreto detrás y etiquetas tipo sticker.
 */
export default function Frente({
  carta,
  deck,
}: {
  carta: Carta;
  deck: DeckMeta;
}) {
  const { papel, tinta, motivo } = deck.colors;
  const etiquetaTipo = ETIQUETA_TIPO[carta.tipo];
  // La pregunta se achica cuando es larga. Escala contra el ANCHO DE LA CARTA
  // (container query), no contra el viewport, para que nunca se corte.
  const largo = carta.texto.length;
  const tamano =
    largo > 170
      ? "clamp(1.05rem, 5.6cqw, 1.45rem)"
      : largo > 110
        ? "clamp(1.25rem, 7cqw, 1.75rem)"
        : "clamp(1.5rem, 9cqw, 2.1rem)";

  return (
    <div
      className="textura-naipe relative flex h-full w-full flex-col overflow-hidden rounded-carta px-7 py-6"
      style={{
        backgroundColor: papel,
        color: tinta,
        containerType: "inline-size",
        boxShadow:
          "inset 0 1.5px 0 rgba(255,255,255,0.35), inset 0 -16px 30px rgba(0,0,0,0.07)",
      }}
    >
      {/* motivo discreto, asomado en la esquina inferior */}
      <Motivo
        tipo={deck.motivo}
        color={motivo}
        className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44"
        style={{ opacity: 0.16 }}
      />

      {/* encabezado */}
      <header className="relative z-10 flex items-center justify-between gap-3">
        <span className="font-display text-[0.72rem] font-extrabold uppercase tracking-[0.14em]">
          {deck.nombre}
        </span>
        <span
          className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 font-display text-[0.58rem] font-bold uppercase tracking-[0.12em]"
          style={{ backgroundColor: `${tinta}1f` }}
        >
          {NIVEL_CORTO[carta.nivel]}
        </span>
      </header>

      {/* pregunta */}
      <div className="relative z-10 flex flex-1 flex-col justify-center py-4">
        {etiquetaTipo && (
          <span
            className="mb-4 inline-flex w-fit items-center rounded-full px-3.5 py-1.5 font-display text-[0.64rem] font-extrabold uppercase tracking-[0.12em]"
            style={{ backgroundColor: tinta, color: papel }}
          >
            {etiquetaTipo}
          </span>
        )}
        <p
          lang="es"
          className="font-display font-extrabold hyphens-auto"
          style={{
            fontSize: tamano,
            lineHeight: 1.14,
            letterSpacing: "-0.01em",
            textWrap: "balance",
            overflowWrap: "break-word",
          }}
        >
          {carta.texto}
        </p>
      </div>

      {/* pie */}
      <footer className="relative z-10 flex items-center justify-between">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-black"
          style={{ backgroundColor: tinta, color: papel }}
        >
          {deck.monograma}
        </span>
        {carta.explicito ? (
          <span
            className="rounded-full px-2.5 py-1 font-display text-[0.6rem] font-black uppercase tracking-[0.12em]"
            style={{ backgroundColor: tinta, color: papel }}
          >
            18+ explícita
          </span>
        ) : (
          <span
            className="font-sans text-[0.58rem] font-bold uppercase tracking-[0.3em]"
            style={{ opacity: 0.55 }}
          >
            Entre Nos
          </span>
        )}
      </footer>
    </div>
  );
}
