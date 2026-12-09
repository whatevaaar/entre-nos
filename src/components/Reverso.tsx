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
      {/* patrón tileado del símbolo, muy sutil, llena el vacío */}
      <div
        className="absolute inset-0 grid grid-cols-4 content-center justify-items-center gap-y-5 p-4 opacity-[0.07]"
        aria-hidden
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <Motivo
            key={i}
            tipo={deck.motivo}
            color={motivo}
            className="h-7 w-7"
          />
        ))}
      </div>

      {/* marco interior fino */}
      <div
        className="absolute inset-[13px] rounded-[16px] border-[2px]"
        style={{ borderColor: motivo, opacity: 0.3 }}
      />

      {/* ícono temático centrado, sobre un disco de papel para que resalte */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="flex aspect-square w-[58%] items-center justify-center rounded-full"
          style={{ backgroundColor: papel, boxShadow: `0 0 0 6px ${papel}` }}
        >
          <Motivo
            tipo={deck.motivo}
            color={motivo}
            className="h-[62%] w-[62%]"
          />
        </div>
      </div>
    </div>
  );
}
