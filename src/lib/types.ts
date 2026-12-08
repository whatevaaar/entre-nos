export type Nivel = "ligero" | "medio" | "profundo";

export type TipoCarta = "pregunta" | "reto" | "eliges" | "todos";

export interface Carta {
  id: string;
  nivel: Nivel;
  tipo: TipoCarta;
  texto: string;
  /** Solo deck "picante": marca cartas explícitas 18+ (ocultas por defecto). */
  explicito?: boolean;
}

/** Formas decorativas retro, una por deck (estilo mid-century). */
export type Motivo =
  | "brindis"
  | "corazon"
  | "chispa"
  | "casa"
  | "luna"
  | "llama";

export interface DeckColors {
  /** Color de marca del deck (botones, barra de progreso, acentos de UI). */
  ui: string;
  /** Texto sobre los botones de color `ui`. */
  uiInk: string;
  /** Fondo plano de la carta (papel de color retro). */
  papel: string;
  /** Texto de la pregunta sobre la carta. */
  tinta: string;
  /** Color de la forma decorativa (motivo). */
  motivo: string;
}

export interface DeckMeta {
  id: string;
  nombre: string;
  tagline: string;
  descripcion: string;
  colors: DeckColors;
  /** Forma decorativa del deck. */
  motivo: Motivo;
  /** Marca de agua / inicial del reverso. */
  monograma: string;
  /** Deck 18+ (muestra aviso y toggle de cartas explícitas). */
  adulto?: boolean;
}

export const ORDEN_NIVEL: Record<Nivel, number> = {
  ligero: 0,
  medio: 1,
  profundo: 2,
};

export const ETIQUETA_NIVEL: Record<Nivel, string> = {
  ligero: "Para romper el hielo",
  medio: "Vamos entrando en confianza",
  profundo: "Sin máscaras",
};

export const ETIQUETA_TIPO: Record<TipoCarta, string> = {
  pregunta: "",
  reto: "Reto",
  eliges: "Tú eliges",
  todos: "Todos responden",
};
