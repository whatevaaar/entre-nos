import type { Motivo as MotivoTipo } from "@/lib/types";

/**
 * Íconos temáticos por deck (brindis, corazón, chispa, casa, luna, llama).
 * SVG puros, planos y bold estilo retro mid-century. Un solo color por prop.
 * Se usan grandes en el reverso y chiquitos en el mazo apilado del home.
 */
export default function Motivo({
  tipo,
  color,
  className = "",
  style,
}: {
  tipo: MotivoTipo;
  color: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={style}
      fill={color}
      stroke="none"
      aria-hidden
      focusable="false"
    >
      {FORMAS[tipo]}
    </svg>
  );
}

// Brindis: un tarro de chela espumoso (amistad / la banda / buenos momentos).
const Brindis = (
  <g>
    {/* asa gruesa en C (detrás del cuerpo) */}
    <path d="M62 46 C84 46 84 74 62 74 L62 65 C72 65 72 55 62 55 Z" />
    {/* cuerpo del tarro (cónico, base redondeada) */}
    <path d="M30 34 H62 L59 82 Q59 87 54 87 H38 Q33 87 33 82 Z" />
    {/* espuma (cap que se une con el borde) */}
    <circle cx="35" cy="31" r="8.5" />
    <circle cx="46" cy="25" r="10.5" />
    <circle cx="57" cy="31" r="8.5" />
    <circle cx="51" cy="30" r="8" />
    <circle cx="40" cy="30" r="8" />
  </g>
);

// Corazón: relación.
const Corazon = (
  <path d="M50 85 C13 59 9 36 24 24 C34 16 45 19 50 31 C55 19 66 16 76 24 C91 36 87 59 50 85 Z" />
);

// Chispa: destello de atracción (sparkle grande + uno chico).
const sparkle =
  "M50 3 C53 38 62 47 97 50 C62 53 53 62 50 97 C47 62 38 53 3 50 C38 47 47 38 50 3 Z";
const Chispa = (
  <g>
    <path transform="translate(2 1) scale(0.8)" d={sparkle} />
    <path transform="translate(60 56) scale(0.32)" d={sparkle} />
  </g>
);

// Casa: hogar / familia (con puerta recortada).
const Casa = (
  <path
    fillRule="evenodd"
    d="M6 50 L50 10 L94 50 L82 50 L82 88 L18 88 L18 50 Z M44 88 L44 63 L56 63 L56 88 Z"
  />
);

// Luna: noche, hablar en serio (creciente limpio + estrella de 4 puntas).
const Luna = (
  <g>
    <path d="M58 12 A39 39 0 1 0 58 88 A31 31 0 1 1 58 12 Z" />
    <path d="M82 20 C83 28 84 29 92 30 C84 31 83 32 82 40 C81 32 80 31 72 30 C80 29 81 28 82 20 Z" />
  </g>
);

// Llama: íntimo / subido de tono (curva superior tipo fuego, no gota).
const Llama = (
  <path d="M50 93 C35 93 25 81 25 65 C25 52 34 48 39 38 C42 47 48 46 46 36 C44 25 48 16 55 8 C53 22 63 28 68 42 C72 53 75 57 75 65 C75 81 65 93 50 93 Z" />
);

const FORMAS: Record<MotivoTipo, React.ReactNode> = {
  brindis: Brindis,
  corazon: Corazon,
  chispa: Chispa,
  casa: Casa,
  luna: Luna,
  llama: Llama,
};
