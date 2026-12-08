import type { DeckMeta } from "@/lib/types";
import Motivo from "./Motivo";

/**
 * Reverso: papel de color retro con el ícono temático del deck en grande,
 * centrado. Sin texto — el ícono (brindis, corazón, chispa, casa, luna, llama)
 * es el que carga el significado.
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
      className={`relative h-full w-full overflow-hidden rounded-carta ${className}`}
      style={{ backgroundColor: papel }}
      aria-hidden
    >
      {/* marco interior fino */}
      <div
        className="absolute inset-[13px] rounded-[16px] border-[2px]"
        style={{ borderColor: motivo, opacity: 0.25 }}
      />

      {/* ícono temático centrado */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Motivo tipo={deck.motivo} color={motivo} className="h-[50%] w-[50%]" />
      </div>
    </div>
  );
}
