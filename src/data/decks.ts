import type { DeckMeta } from "@/lib/types";

/**
 * Metadata e identidad visual de cada deck.
 * El contenido (las cartas) vive en /content/<id>.json.
 */
// Paleta retro mid-century: papeles de color saturado-suave + formas bold.
export const DECKS: DeckMeta[] = [
  {
    id: "amigos",
    nombre: "Entre Amigos",
    tagline: "Para la banda de siempre",
    descripcion:
      "Risas, nostalgia y esas historias que solo salen cuando hay confianza. De lo ligero a lo que de verdad importa.",
    monograma: "A",
    audiencia: "ambos",
    motivo: "brindis",
    colors: {
      ui: "#E39A17", // ámbar
      uiInk: "#2A1500",
      papel: "#F3D46A", // amarillo mantequilla
      tinta: "#6E2410",
      motivo: "#A82414", // rojo profundo (buen contraste sobre el amarillo)
    },
  },
  {
    id: "pareja",
    nombre: "Nosotros",
    tagline: "Para los que ya se eligieron",
    descripcion:
      "Redescubran lo que creían saber del otro. Memoria, deseo y futuro para parejas que quieren seguir conociéndose.",
    monograma: "N",
    audiencia: "pareja",
    motivo: "corazon",
    colors: {
      ui: "#B51E52", // vino-rosa (AA con uiInk)
      uiInk: "#FFF0F4",
      papel: "#F0A3BC", // rosa
      tinta: "#6E1733",
      motivo: "#7E203F", // vino
    },
  },
  {
    id: "citas",
    nombre: "Primera Cita",
    tagline: "Antes de que llegue la cuenta",
    descripcion:
      "Curiosidad sin interrogatorio. Preguntas para saltarte el small talk y descubrir a quién tienes enfrente.",
    monograma: "P",
    audiencia: "pareja",
    motivo: "chispa",
    colors: {
      ui: "#C13516", // coral quemado oscuro (AA con uiInk)
      uiInk: "#FFE9E0",
      papel: "#F15C43", // coral
      tinta: "#4A1205",
      motivo: "#5A1208", // vino (buen contraste sobre el coral)
    },
  },
  {
    id: "familia",
    nombre: "En Familia",
    tagline: "Para la sobremesa de siempre",
    descripcion:
      "La mesa, las anécdotas que se repiten y lo que nunca nos atrevemos a decir en ella. Para papás, hijos, hermanos y abuelos.",
    monograma: "F",
    audiencia: "ambos",
    motivo: "casa",
    colors: {
      ui: "#5A7222", // verde olivo oscuro (AA con uiInk)
      uiInk: "#F2F5DD",
      papel: "#C3CC63", // chartreuse
      tinta: "#2A3F1E",
      motivo: "#2E5233", // verde bosque
    },
  },
  {
    id: "profundo",
    nombre: "Honesto",
    tagline: "Para hablar en serio",
    descripcion:
      "Vulnerabilidad de verdad. Las preguntas que normalmente evitamos, con quien de verdad quieres acercarte.",
    monograma: "H",
    audiencia: "ambos",
    motivo: "luna",
    colors: {
      ui: "#4F5FA8", // azul índigo
      uiInk: "#EEF1FF",
      papel: "#C6D3F2", // periwinkle
      tinta: "#26305E",
      motivo: "#38478C", // azul marino
    },
  },
  {
    id: "picante",
    nombre: "Sin Filtro",
    tagline: "Súbele a la temperatura",
    descripcion:
      "Atrevido, incómodo y divertido. Deseo, secretos y retos. Trae un par de cartas explícitas para quien se anime.",
    monograma: "S",
    audiencia: "ambos",
    adulto: true,
    motivo: "llama",
    colors: {
      ui: "#C01E7E", // magenta oscuro (AA con uiInk)
      uiInk: "#FFE6F5",
      papel: "#ED6AA6", // rosa caliente
      tinta: "#4A0E35",
      motivo: "#5A0E3E", // ciruela (buen contraste sobre el rosa)
    },
  },
];

export const DECK_MAP: Record<string, DeckMeta> = Object.fromEntries(
  DECKS.map((d) => [d.id, d]),
);

export function getDeck(id: string): DeckMeta | undefined {
  return DECK_MAP[id];
}
