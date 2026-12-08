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
    {/* espuma */}
    <circle cx="33" cy="30" r="9" />
    <circle cx="48" cy="25" r="11" />
    <circle cx="62" cy="30" r="9" />
    {/* cuerpo del tarro */}
    <path d="M29 33 L67 33 L63 80 C63 84 60 86 56 86 L40 86 C36 86 33 84 33 80 Z" />
    {/* asa */}
    <path d="M67 41 C83 41 83 68 67 68 L67 61 C75 61 75 48 67 48 Z" />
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

// Luna: noche, hablar en serio (creciente + estrellita).
const Luna = (
  <g>
    <path transform="translate(4 2)" d="M55 15 A45 45 0 1 0 55 85 A36 36 0 1 1 55 15 Z" />
    <circle cx="78" cy="26" r="4.5" />
  </g>
);

// Llama: íntimo / subido de tono.
const Llama = (
  <path d="M50 6 C64 28 74 40 70 58 C66 80 58 94 50 94 C40 94 30 84 30 64 C30 50 42 46 44 32 C50 40 56 40 54 30 C52 22 50 14 50 6 Z" />
);

const FORMAS: Record<MotivoTipo, React.ReactNode> = {
  brindis: Brindis,
  corazon: Corazon,
  chispa: Chispa,
  casa: Casa,
  luna: Luna,
  llama: Llama,
};
