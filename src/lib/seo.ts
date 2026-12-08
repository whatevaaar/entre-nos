import type { Carta, Nivel } from "./types";

/** Dominio público del sitio (para canonical, sitemap y Open Graph). */
export const SITE_URL = "https://entre-nos-pearl.vercel.app";

/**
 * Copy orientado a SEO por mazo. Cada página /mazos/[id] ataca un cluster de
 * búsquedas reales en español de México. Esto es texto indexable: sin él, la
 * app (que se renderiza en el cliente) es invisible para Google.
 */
export interface SeoMazo {
  /** Encabezado visible H1. */
  h1: string;
  /** <title> del documento (≤ ~60 car. ideal). */
  title: string;
  /** meta description (≤ ~155 car.). */
  description: string;
  /** Párrafo de intro, con la keyword de forma natural. */
  intro: string;
  /** Pregunta frecuente + respuesta (bloque corto de valor/SEO). */
  faqP: string;
  faqR: string;
}

export const SEO_MAZO: Record<string, SeoMazo> = {
  amigos: {
    h1: "Preguntas para conocer mejor a tus amigos",
    title: "Preguntas para amigos: 40+ para conversaciones reales | Entre Nos",
    description:
      "Más de 40 preguntas para conocer mejor a tus amigos y tener conversaciones de verdad en cualquier reunión. Gratis, sin registro y para jugar en persona.",
    intro:
      "Las mejores reuniones no se arman con small talk. Estas preguntas para amigos van de lo ligero a lo profundo para que la banda deje el piloto automático y cuente las historias que casi nunca salen. Se juega con un solo teléfono que pasa de mano en mano.",
    faqP: "¿Cómo se juega con amigos?",
    faqR: "Se baraja el mazo en el teléfono, se pasa entre todos y cada quien responde la carta que le toca. Siempre se puede saltar una pregunta sin pena.",
  },
  pareja: {
    h1: "Preguntas para parejas",
    title: "Preguntas para parejas: 40+ para redescubrirse | Entre Nos",
    description:
      "Más de 40 preguntas para parejas que quieren seguir conociéndose: memoria, deseo y futuro. Gratis y sin registro, para jugar juntos con un solo teléfono.",
    intro:
      "Llevar tiempo juntos no significa que ya se sepan todo. Estas preguntas para parejas están hechas para redescubrir al otro: lo que recuerdan, lo que desean y lo que todavía no se han dicho en voz alta. Ideales para una noche sin pantallas.",
    faqP: "¿Para qué tipo de pareja son?",
    faqR: "Funcionan para parejas que ya tienen confianza y quieren profundizar. Suben de intensidad poco a poco, así que ustedes marcan hasta dónde llegar.",
  },
  citas: {
    h1: "Preguntas para una primera cita",
    title:
      "Preguntas para una primera cita que no se sienten interrogatorio | Entre Nos",
    description:
      "Preguntas para una primera cita para saltarte el small talk sin que parezca interrogatorio. Curiosas, coquetas y gratis. Perfectas para romper el hielo.",
    intro:
      "Una primera cita no tiene que sentirse como una entrevista de trabajo. Estas preguntas son curiosas y un poco coquetas para saltarte el '¿y a qué te dedicas?' y descubrir de verdad a quién tienes enfrente, sin invadir.",
    faqP: "¿Sirven si apenas nos conocemos?",
    faqR: "Sí: empiezan ligeras para romper el hielo y suben a medida que agarran confianza. Nada demasiado pesado para una primera cita.",
  },
  familia: {
    h1: "Preguntas y dinámicas para la familia",
    title: "Preguntas para la familia: dinámicas para la sobremesa | Entre Nos",
    description:
      "Preguntas y dinámicas para la familia que sacan plática en la sobremesa: anécdotas, recuerdos y lo que nunca se dice en la mesa. Gratis y para todas las edades.",
    intro:
      "La sobremesa es donde pasa lo bueno. Estas preguntas para la familia sacan las anécdotas que se repiten, los recuerdos de la infancia y, poco a poco, lo que casi nunca se dice en la mesa. Para papás, hijos, hermanos y abuelos.",
    faqP: "¿Es apta para toda la familia?",
    faqR: "Sí. Va de recuerdos y risas a conversaciones más honestas entre generaciones, sin contenido adulto. Cada quien responde solo lo que quiere.",
  },
  profundo: {
    h1: "Preguntas profundas para conocer a alguien",
    title: "Preguntas profundas para conocer a alguien de verdad | Entre Nos",
    description:
      "Preguntas profundas para conocer a alguien de verdad: las que normalmente evitamos, sobre miedos, heridas y lo que no decimos. Gratis, para conversaciones honestas.",
    intro:
      "Hay conversaciones que no caben en un chat. Estas preguntas profundas están pensadas para bajar la guardia y hablar en serio con quien de verdad quieres acercarte: sobre lo que callas, lo que te mueve y lo que casi nunca dices en voz alta.",
    faqP: "¿Con quién conviene jugarlas?",
    faqR: "Con gente en la que ya confías. La profundidad se gana: las cartas suben de intensidad para que el grupo entre en confianza antes de lo más vulnerable.",
  },
  picante: {
    h1: "Preguntas picantes para parejas (+18)",
    title:
      "Preguntas picantes para parejas y grupos atrevidos (+18) | Entre Nos",
    description:
      "Preguntas picantes para parejas y grupos atrevidos: deseo, secretos y retos con actitud. Contenido +18 opcional. Gratis y para jugar en persona.",
    intro:
      "Para cuando el grupo ya agarró confianza y quiere subirle a la temperatura. Estas preguntas picantes van del coqueteo con clase a lo más atrevido, con un interruptor aparte para las cartas explícitas +18. Tú decides hasta dónde.",
    faqP: "¿Qué tan explícito es?",
    faqR: "La mayoría es sugerente y con picardía, no explícito. Las cartas explícitas +18 vienen marcadas aparte y ocultas por defecto; se activan con un interruptor solo si el grupo quiere.",
  },
};

/** Toma una muestra repartida entre niveles para mostrar en la landing. */
export function muestraPorNivel(cartas: Carta[], porNivel = 6): Carta[] {
  const niveles: Nivel[] = ["ligero", "medio", "profundo"];
  const out: Carta[] = [];
  for (const nivel of niveles) {
    out.push(
      ...cartas
        .filter((c) => c.nivel === nivel && !c.explicito)
        .slice(0, porNivel),
    );
  }
  return out;
}
