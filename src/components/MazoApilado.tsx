import type { DeckMeta } from "@/lib/types";
import Reverso from "./Reverso";

/** Un mazo visto como pila de cartas: capas con rotación y profundidad. */
export default function MazoApilado({ deck }: { deck: DeckMeta }) {
  return (
    <div className="relative aspect-[2.5/3.5] w-full">
      {/* capas traseras que dan "grosor" al mazo */}
      <div
        className="absolute inset-0 rounded-carta"
        style={{
          backgroundColor: deck.colors.ui,
          transform: "translate(7px, 9px) rotate(5deg)",
          filter: "brightness(0.7)",
          boxShadow: "0 10px 20px -10px rgba(0,0,0,0.6)",
        }}
      />
      <div
        className="absolute inset-0 rounded-carta"
        style={{
          backgroundColor: deck.colors.ui,
          transform: "translate(3px, 4px) rotate(2.5deg)",
          filter: "brightness(0.85)",
          boxShadow: "0 10px 20px -10px rgba(0,0,0,0.6)",
        }}
      />
      {/* carta de encima */}
      <div className="absolute inset-0 rounded-carta shadow-carta">
        <Reverso deck={deck} />
      </div>
    </div>
  );
}
