"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Carta, DeckMeta } from "@/lib/types";
import Frente from "./Frente";
import Reverso from "./Reverso";

/**
 * Carta con volteo 3D real (rotateY). Muestra el reverso hasta que se voltea;
 * entonces revela la pregunta. El tamaño sigue la proporción física 2.5:3.5.
 */
export default function Carta3D({
  carta,
  deck,
  volteada,
  onVoltear,
}: {
  carta: Carta;
  deck: DeckMeta;
  volteada: boolean;
  onVoltear: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onVoltear}
      aria-pressed={volteada}
      aria-label={
        volteada
          ? "Carta revelada. Toca para la siguiente."
          : "Toca para revelar la carta"
      }
      className="perspective relative block h-full w-full cursor-pointer rounded-carta focus:outline-none"
    >
      {/* grosor del naipe: dos cantos en el tono del propio papel (oscurecidos),
          no en negro, para que lea como canto de cartulina y no como sombra dura.
          El de abajo proyecta la sombra realista. */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-carta"
        style={{
          backgroundColor: deck.colors.papel,
          filter: "brightness(0.78)",
          transform: "translateY(6px)",
          boxShadow:
            "0 2px 2px rgba(0,0,0,0.3), 0 14px 26px -12px rgba(0,0,0,0.55), 0 30px 46px -24px rgba(0,0,0,0.5)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 rounded-carta"
        style={{
          backgroundColor: deck.colors.papel,
          filter: "brightness(0.9)",
          transform: "translateY(3px)",
        }}
      />
      <motion.div
        className="preserve-3d relative h-full w-full"
        animate={{ rotateY: volteada ? 0 : 180 }}
        initial={false}
        transition={
          reduce
            ? { duration: 0 }
            : // Blando y con inercia (~550 ms): arranca lento, acelera y asienta,
              // para que el volteo se sienta como cartón girando, no un toggle.
              { type: "spring", stiffness: 120, damping: 14, mass: 1.3 }
        }
      >
        {/* frente (pregunta) */}
        <div
          className="backface-hidden absolute inset-0 h-full w-full rounded-carta"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg) translateZ(1px)",
          }}
        >
          <Frente carta={carta} deck={deck} />
        </div>
        {/* reverso */}
        <div
          className="backface-hidden absolute inset-0 h-full w-full rounded-carta"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg) translateZ(1px)",
          }}
        >
          <Reverso deck={deck} />
        </div>
      </motion.div>
    </button>
  );
}
