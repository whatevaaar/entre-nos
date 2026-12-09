import type { DeckMeta } from "@/lib/types";
import Motivo from "./Motivo";

/**
 * Reverso: papel de color retro con el ícono temático del deck en grande,
 * centrado, sobre un patrón tileado del mismo símbolo (textura de naipe).
 * Sin texto — el ícono (brindis, corazón, chispa, casa, luna, llama) carga
 * el significado.
 */
export default function Reverso({
  deck,
  className = "",
}: {
  deck: DeckMeta;
  className?: string;
}) {
  const { papel, motivo } = deck.colors;

  return (
    <div
      className={`textura-naipe relative h-full w-full overflow-hidden rounded-carta ${className}`}
      style={{
        backgroundColor: papel,
        boxShadow:
          "inset 0 1.5px 0 rgba(255,255,255,0.35), inset 0 -16px 30px rgba(0,0,0,0.08)",
      }}
      aria-hidden
    >
      {/* Watermarks grandes del símbolo, sangrando desde esquinas opuestas:
          dan textura sin patrón repetido que se recorte feo. Escalan con la
          carta (medidas en %) para servir también en la miniatura del home. */}
      <Motivo
        tipo={deck.motivo}
        color={motivo}
        className="pointer-events-none absolute -left-[14%] -top-[10%] h-[52%] w-[52%] -rotate-12"
        style={{ opacity: 0.08 }}
      />
      <Motivo
        tipo={deck.motivo}
        color={motivo}
        className="pointer-events-none absolute -bottom-[10%] -right-[14%] h-[52%] w-[52%] rotate-12"
        style={{ opacity: 0.08 }}
      />

      {/* marco interior fino */}
      <div
        className="absolute inset-[7%] rounded-[16px] border-[2px]"
        style={{ borderColor: motivo, opacity: 0.28 }}
      />

      {/* ícono temático centrado (sin disco: no corta el fondo) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Motivo
          tipo={deck.motivo}
          color={motivo}
          className="h-[32%] w-[32%]"
          style={{ opacity: 0.92 }}
        />
      </div>
    </div>
  );
}
