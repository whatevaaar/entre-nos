export type Nivel = "ligero" | "medio" | "profundo";

export type TipoCarta = "pregunta" | "reto" | "eliges" | "todos";

/** Cómo se juega un mazo. `ambos` = el jugador elige pareja o grupo al entrar. */
export type Audiencia = "pareja" | "grupo" | "ambos";

/** El modo efectivo elegido al jugar (nunca "ambos"). */
export type Modo = "pareja" | "grupo";

export interface Carta {
  id: string;
  nivel: Nivel;
  tipo: TipoCarta;
  texto: string;
  /** Solo deck "picante": marca cartas explícitas 18+ (ocultas por defecto). */
  explicito?: boolean;
  /** La carta solo funciona en este modo (p.ej. coros de grupo). Se oculta en el otro. */
  solo?: Modo;
}

/** Formas decorativas retro, una por deck (estilo mid-century). */
export type Motivo =
  "brindis" | "corazon" | "chispa" | "casa" | "luna" | "llama";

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
  /** Cómo se juega: 2 personas, grupo, o configurable al entrar. */
  audiencia: Audiencia;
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
