import type { Carta } from "./types";
import amigos from "@content/amigos.json";
import pareja from "@content/pareja.json";
import citas from "@content/citas.json";
import familia from "@content/familia.json";
import profundo from "@content/profundo.json";
import picante from "@content/picante.json";

const CONTENIDO: Record<string, Carta[]> = {
  amigos: amigos as Carta[],
  pareja: pareja as Carta[],
  citas: citas as Carta[],
  familia: familia as Carta[],
  profundo: profundo as Carta[],
  picante: picante as Carta[],
};

export function getCartas(deckId: string): Carta[] {
  return CONTENIDO[deckId] ?? [];
}

export function contarCartas(deckId: string): number {
  return getCartas(deckId).length;
}
