import type { Carta, Nivel } from "./types";
import { getCartas } from "./content";

/**
 * Listas evergreen (/preguntas/[slug]): artículos tipo "N preguntas para…" que
 * atacan keywords amplias que NO cubren las landings por mazo, mezclando cartas
 * de varios mazos (para no duplicar contenido) y enlazando a los mazos completos.
 */
export interface Fuente {
  deckId: string;
  nivel: Nivel;
}

export interface Lista {
  slug: string;
  /** H1 sin el número (el número se calcula de las cartas reales). */
  h1: string;
  /** <title> sin número. */
  tituloBase: string;
  description: string;
  intro: string;
  /** De dónde salen las preguntas (orden = orden de aparición). */
  fuentes: Fuente[];
  /** Mazos a enlazar como "juega el completo". */
  mazos: string[];
}

export const LISTAS: Record<string, Lista> = {
  "para-romper-el-hielo": {
    slug: "para-romper-el-hielo",
    h1: "preguntas para romper el hielo",
    tituloBase: "Preguntas para romper el hielo",
    description:
      "Preguntas para romper el hielo en reuniones, clase o el trabajo, sin que se sientan forzadas ni a interrogatorio. De lo ligero a lo divertido. Gratis.",
    intro:
      "Romper el hielo no es preguntar '¿a qué te dedicas?'. Estas preguntas arrancan ligeras y con historia detrás, perfectas para una reunión, una clase o un grupo que apenas se conoce. Nadie se siente interrogado y la plática fluye sola.",
    fuentes: [
      { deckId: "amigos", nivel: "ligero" },
      { deckId: "citas", nivel: "ligero" },
    ],
    mazos: ["amigos", "citas", "familia"],
  },
  "para-fiestas": {
    slug: "para-fiestas",
    h1: "preguntas y retos para fiestas",
    tituloBase: "Preguntas para fiestas y reuniones",
    description:
      "Un juego de preguntas y retos para fiestas y reuniones: risas, confesiones y dinámicas de grupo. Gratis y para jugar con un solo teléfono que pasa de mano en mano.",
    intro:
      "Para cuando la reunión necesita un empujón. Esta mezcla de preguntas y retos anima cualquier fiesta: confesiones, historias vergonzosas y dinámicas donde todos participan. Se juega con un solo teléfono que va pasando por la mesa.",
    fuentes: [
      { deckId: "amigos", nivel: "medio" },
      { deckId: "picante", nivel: "ligero" },
    ],
    mazos: ["amigos", "picante"],
  },
  incomodas: {
    slug: "incomodas",
    h1: "preguntas incómodas para conocer a alguien",
    tituloBase: "Preguntas incómodas (pero buenas)",
    description:
      "Preguntas incómodas para conocer a alguien de verdad: las que normalmente evitamos, sobre miedos, secretos y honestidad. Para quien se anima a bajar la guardia.",
    intro:
      "Las mejores conversaciones viven justo después de la pregunta incómoda. Esta selección reúne las que normalmente esquivamos —sobre lo que callas, lo que deseas y lo que te da pena admitir— para hablar en serio con quien ya hay confianza.",
    fuentes: [
      { deckId: "profundo", nivel: "medio" },
      { deckId: "picante", nivel: "medio" },
    ],
    mazos: ["profundo", "picante", "pareja"],
  },
};

/** Reúne las cartas (sin explícitas) de una lista, en orden y sin repetir. */
export function cartasDeLista(slug: string): Carta[] {
  const lista = LISTAS[slug];
  if (!lista) return [];
  const vistas = new Set<string>();
  const out: Carta[] = [];
  for (const f of lista.fuentes) {
    for (const c of getCartas(f.deckId)) {
      if (c.nivel === f.nivel && !c.explicito && !vistas.has(c.id)) {
        vistas.add(c.id);
        out.push(c);
      }
    }
  }
  return out;
}
