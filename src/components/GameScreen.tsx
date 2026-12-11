"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "framer-motion";
import type { Carta, DeckMeta, Modo, Nivel } from "@/lib/types";
import { ORDEN_NIVEL } from "@/lib/types";
import { getCartas } from "@/lib/content";
import { construirMazo, reconstruirMazo } from "@/lib/shuffle";
import {
  useVistas,
  useFavoritas,
  useRetos,
  usePersistente,
} from "@/lib/storage";
import { track } from "@vercel/analytics";
import { vibrar } from "@/lib/haptics";
import { compartirCarta } from "@/lib/compartir";
import Carta3D from "./Carta3D";
import Motivo from "./Motivo";
import CervezaButton from "./CervezaButton";
import ThemeToggle from "./ThemeToggle";

const BISEL =
  "inset 0 1.5px 0 rgba(255,255,255,0.35), inset 0 -16px 30px rgba(0,0,0,0.07)";

// --- Animación de la carta (estilo "swipe de baraja") -----------------------
// La carta ENTRANTE sube suave desde la pila (spring con un leve asentamiento).
const SPRING_ENTRA = {
  type: "spring",
  stiffness: 320,
  damping: 30,
  mass: 0.9,
} as const;
// SALIDA: la carta saliente vuela en su propia capa (ver CartaSaliente) para
// que la siguiente se vea de inmediato, sin esperar a que termine el gesto.
const SPRING_SALE = {
  type: "spring",
  stiffness: 230,
  damping: 24,
  mass: 0.9,
} as const;
// Regreso al centro cuando el swipe no alcanzó el umbral.
const SPRING_SNAP = {
  type: "spring",
  stiffness: 520,
  damping: 34,
  mass: 0.8,
} as const;
// Umbral de desplazamiento (px) para que la carta "se vaya" al soltar.
const UMBRAL_SWIPE = 90;

// Datos de la carta que está volando fuera de cuadro (capa independiente).
type Saliente = {
  carta: Carta;
  volteada: boolean;
  dir: -1 | 1;
  desde: number;
  velocidad: number;
};

/**
 * Carta que sale de cuadro en su propia capa, encima de la siguiente (que ya
 * está montada y visible). Anima su x desde donde quedó el gesto hasta fuera de
 * pantalla; al terminar, avisa para desmontarse. No bloquea la carta de abajo.
 */
function CartaSaliente({
  info,
  deck,
  onDone,
}: {
  info: Saliente;
  deck: DeckMeta;
  onDone: () => void;
}) {
  const x = useMotionValue(info.desde);
  const rotate = useTransform(x, [-320, 0, 320], [-16, 0, 16]);
  useEffect(() => {
    const ancho = typeof window !== "undefined" ? window.innerWidth : 420;
    const controls = animate(x, info.dir * (ancho + 160), {
      ...SPRING_SALE,
      velocity: info.velocidad,
    });
    controls.then(onDone);
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ x, rotate, zIndex: 20 }}
      aria-hidden
    >
      <Carta3D
        carta={info.carta}
        deck={deck}
        volteada={info.volteada}
        onVoltear={() => {}}
      />
    </motion.div>
  );
}

export default function GameScreen({ deck }: { deck: DeckMeta }) {
  const reduce = useReducedMotion();
  const todas = useMemo(() => getCartas(deck.id), [deck.id]);
  const {
    vistas,
    marcarVista,
    reiniciar: reiniciarVistas,
    hidratado: vHidratado,
  } = useVistas(deck.id);
  const { esFavorita, alternar, hidratado: fHidratado } = useFavoritas();
  const { incluirRetos, setIncluirRetos, hidratado: rHidratado } = useRetos();
  // ¿Este deck tiene retos? Solo entonces mostramos su toggle.
  const tieneRetos = useMemo(
    () => todas.some((c) => c.tipo === "reto"),
    [todas],
  );

  // Modo (pareja/grupo) y preferencia +18 se recuerdan por deck.
  const {
    valor: modoPref,
    set: setModoPref,
    hidratado: mHidratado,
  } = usePersistente<Modo | null>(`modo:${deck.id}`, null);
  const modo: Modo =
    modoPref ?? (deck.audiencia === "ambos" ? "grupo" : deck.audiencia);
  const {
    valor: incluirExplicitas,
    set: setIncluirExplicitas,
    hidratado: eHidratado,
  } = usePersistente<boolean>(`explicitas:${deck.id}`, false);

  // Pantalla de entrada: +18 siempre la muestra; los decks "ambos" solo la
  // primera vez (luego se recuerda el modo).
  const necesitaEntrada =
    !!deck.adulto || (deck.audiencia === "ambos" && modoPref == null);
  const [entrado, setEntrado] = useState(false);
  const [mazo, setMazo] = useState<Carta[]>([]);
  const [indice, setIndice] = useState(0);
  const [volteada, setVolteada] = useState(false);
  const [saliente, setSaliente] = useState<Saliente | null>(null);
  // La carta sigue el dedo (x) y rota un poco según cuánto la jalas, como un
  // naipe que sostienes de una esquina. La sombra se abre al levantarla.
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-320, 0, 320], [-16, 0, 16]);
  const sombraOpacidad = useTransform(x, [-220, 0, 220], [0.5, 0.28, 0.5]);
  const sombraEscala = useTransform(x, [-220, 0, 220], [1.18, 1, 1.18]);
  // Transición entre niveles: avisa antes de ir más hondo (una vez por nivel).
  const [anuncio, setAnuncio] = useState<Nivel | null>(null);
  const [anunciados, setAnunciados] = useState<Set<Nivel>>(new Set());

  // Base de cartas según los toggles actuales (+18 y retos) y el modo.
  const calcularBase = useCallback(
    (incExplicitas: boolean, incRetos: boolean) => {
      let b =
        deck.adulto && !incExplicitas
          ? todas.filter((c) => !c.explicito)
          : todas;
      if (!incRetos) b = b.filter((c) => c.tipo !== "reto");
      return b.filter((c) => !c.solo || c.solo === modo);
    },
    [todas, deck.adulto, modo],
  );

  // Construcción inicial: solo al hidratar o cambiar de deck/modo. Los toggles
  // NO rebarajan aquí (eso lo hace reconstruirMazo preservando la posición).
  useEffect(() => {
    if (!vHidratado || !rHidratado || !eHidratado || !mHidratado) return;
    setMazo(
      construirMazo(
        calcularBase(incluirExplicitas, incluirRetos),
        new Set(vistas),
      ),
    );
    setIndice(0);
    setVolteada(false);
    setAnuncio(null);
    setAnunciados(new Set());
    // No dependemos de `vistas` ni de los toggles para no rebarajar a media sesión.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vHidratado, rHidratado, eHidratado, mHidratado, deck.id, modo]);

  // Toggle a media sesión: reconstruye el mazo sin perder la posición actual.
  function reconstruirConservando(base: Carta[]) {
    const { mazo: m, indice: i } = reconstruirMazo(
      base,
      mazo,
      indice,
      new Set(vistas),
    );
    setMazo(m);
    setIndice(i);
    vibrar(8);
  }

  function alternarExplicitas() {
    const next = !incluirExplicitas;
    setIncluirExplicitas(next);
    reconstruirConservando(calcularBase(next, incluirRetos));
  }

  function alternarRetos() {
    const next = !incluirRetos;
    setIncluirRetos(next);
    reconstruirConservando(calcularBase(incluirExplicitas, next));
  }

  const carta = mazo[indice];
  const total = mazo.length;
  const listo = vHidratado && rHidratado && eHidratado && mHidratado;
  const termino = listo && total > 0 && indice >= total;

  // Si aparece una transición de nivel o el fin de mazo, la carta saliente ya
  // no tiene dónde volar: la descartamos para que no quede colgada.
  useEffect(() => {
    if (anuncio || termino) setSaliente(null);
  }, [anuncio, termino]);

  function voltear() {
    if (!carta || saliente) return;
    setVolteada((v) => {
      const nueva = !v;
      if (nueva) {
        vibrar(14);
        marcarVista(carta.id);
      }
      return nueva;
    });
  }

  // Cambios de índice (sin animación de salida; eso lo hace `salir`).
  function pasarSiguiente() {
    if (!carta) return;
    const prox = mazo[indice + 1];
    // Si la próxima carta sube de nivel y aún no avisamos ese nivel, pausa.
    if (
      prox &&
      ORDEN_NIVEL[prox.nivel] > ORDEN_NIVEL[carta.nivel] &&
      !anunciados.has(prox.nivel)
    ) {
      setAnuncio(prox.nivel);
      setAnunciados((s) => new Set(s).add(prox.nivel));
    }
    setVolteada(false);
    setIndice((i) => i + 1);
  }

  function pasarAnterior() {
    if (indice === 0) return;
    setVolteada(false);
    setIndice((i) => i - 1);
  }

  // Avanza de carta YA (la siguiente queda visible al instante) y manda la
  // carta vieja a volar en su propia capa. dir: -1 siguiente, +1 anterior.
  function salir(dir: -1 | 1, velocidad = 0) {
    if (saliente || !carta) return;
    if (dir > 0 && indice === 0) {
      animate(x, 0, SPRING_SNAP);
      return;
    }
    vibrar(8);
    if (reduce) {
      x.set(0);
      if (dir < 0) pasarSiguiente();
      else pasarAnterior();
      return;
    }
    // Captura el estado visible actual y avanza de inmediato.
    setSaliente({ carta, volteada, dir, desde: x.get(), velocidad });
    x.set(0);
    if (dir < 0) pasarSiguiente();
    else pasarAnterior();
  }

  function onDragEnd(_: unknown, info: PanInfo) {
    const dx = info.offset.x;
    const vx = info.velocity.x;
    if (dx < -UMBRAL_SWIPE || vx < -600) salir(-1, vx);
    else if (dx > UMBRAL_SWIPE || vx > 600) salir(1, vx);
    else animate(x, 0, SPRING_SNAP);
  }

  async function compartir() {
    if (!carta) return;
    vibrar(8);
    const r = await compartirCarta(carta, deck);
    if (r !== "error")
      track("carta_compartida", { deck: deck.id, resultado: r });
  }

  function reiniciar() {
    setMazo(
      construirMazo(
        calcularBase(incluirExplicitas, incluirRetos),
        new Set(vistas),
      ),
    );
    setIndice(0);
    setVolteada(false);
    setAnuncio(null);
    setAnunciados(new Set());
  }

  // Borra el progreso de este mazo (lo visto) y vuelve a empezar de cero.
  function empezarDeCero() {
    reiniciarVistas();
    setMazo(
      construirMazo(calcularBase(incluirExplicitas, incluirRetos), new Set()),
    );
    setIndice(0);
    setVolteada(false);
    setAnuncio(null);
    setAnunciados(new Set());
  }

  const progreso = total > 0 ? Math.min(indice, total) / total : 0;

  // Espera a hidratar las preferencias (modo/+18) para no parpadear la entrada.
  if (!listo) {
    return (
      <main className="bg-fieltro flex min-h-[100dvh] flex-col px-5 pb-8 pt-5">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 font-sans text-sm text-tinta/60"
              aria-label="Volver a los mazos"
            >
              <span aria-hidden>←</span> Mazos
            </Link>
            <p className="flex-1 truncate text-center font-display text-base font-extrabold leading-none text-tinta">
              {deck.nombre}
            </p>
            <span className="w-[52px]" />
          </div>
          <div className="flex flex-1 items-center justify-center py-5">
            <div className="aspect-[2.5/3.5] w-full max-w-[22rem] animate-pulse rounded-carta bg-black/5" />
          </div>
        </div>
      </main>
    );
  }

  // Pantalla de entrada (+18 y/o elegir pareja vs grupo la primera vez).
  if (necesitaEntrada && !entrado) {
    return (
      <EntradaMazo
        deck={deck}
        onEntrar={(m) => {
          setModoPref(m);
          setEntrado(true);
        }}
      />
    );
  }

  return (
    <main
      className="bg-fieltro flex min-h-[100dvh] flex-col px-5 pb-8 pt-5"
      style={{ ["--acc" as string]: deck.colors.ui } as React.CSSProperties}
    >
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
        {/* Barra superior */}
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-sans text-sm text-tinta/60 transition-colors hover:text-tinta"
            aria-label="Volver a los mazos"
          >
            <span aria-hidden>←</span> Mazos
          </Link>
          <p className="flex-1 truncate text-center font-display text-base font-extrabold leading-none text-tinta">
            {deck.nombre}
          </p>
          <div className="flex min-w-[52px] items-center justify-end gap-1">
            <ThemeToggle className="-mr-1" />
            {/* Compartir: espacio reservado siempre; solo cambia opacidad para
                no mover el contador (sin layout shift). */}
            {(() => {
              const mostrar = !termino && !!carta && volteada;
              return (
                <button
                  type="button"
                  onClick={compartir}
                  aria-label="Compartir esta carta como imagen"
                  aria-hidden={!mostrar}
                  tabIndex={mostrar ? 0 : -1}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-tinta/50 transition-opacity hover:text-tinta"
                  style={{
                    opacity: mostrar ? 1 : 0,
                    pointerEvents: mostrar ? "auto" : "none",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[1.15rem] w-[1.15rem]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M12 16V4M12 4 8 8M12 4l4 4M5 13v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5" />
                  </svg>
                </button>
              );
            })()}
            <span className="font-sans text-sm tabular-nums text-tinta/50">
              {total > 0 ? `${Math.min(indice + 1, total)}/${total}` : "—"}
            </span>
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-black/10">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: deck.colors.ui }}
            animate={{ width: `${progreso * 100}%` }}
            transition={{ duration: reduce ? 0 : 0.4 }}
          />
        </div>

        {/* Zona de carta */}
        <div className="perspective relative flex flex-1 items-center justify-center py-5">
          {listo && !anuncio && termino ? (
            <FinDeMazo
              deck={deck}
              onReiniciar={reiniciar}
              onEmpezarDeCero={empezarDeCero}
            />
          ) : (
            // Stage de tamaño fijo: SIEMPRE presente mientras se juega, para
            // reservar el espacio y evitar layout shift al voltear/saltar.
            <div className="relative mx-auto aspect-[2.5/3.5] w-full max-w-[22rem]">
              {!listo && (
                <div className="absolute inset-0 animate-pulse rounded-carta bg-black/5" />
              )}

              {listo && anuncio && (
                <TransicionNivel
                  deck={deck}
                  nivel={anuncio}
                  onSeguir={() => setAnuncio(null)}
                />
              )}

              {listo && !anuncio && !termino && carta && (
                <>
                  {/* Mazo debajo: 2 cartas estáticas que asoman para que lea como
                      una pila física y no una carta suelta. No se animan. */}
                  {!reduce && (
                    <>
                      <div
                        aria-hidden
                        className="absolute inset-0 rounded-carta"
                        style={{
                          backgroundColor: deck.colors.papel,
                          filter: "brightness(0.9)",
                          transform: "translateY(15px) scale(0.955)",
                          boxShadow: "0 12px 22px -14px rgba(0,0,0,0.55)",
                        }}
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 rounded-carta"
                        style={{
                          backgroundColor: deck.colors.papel,
                          filter: "brightness(0.96)",
                          transform: "translateY(7px) scale(0.978)",
                        }}
                      />
                    </>
                  )}

                  {/* Carta activa: sigue el dedo (drag en x), rota según cuánto
                      la jalas y, al soltar, se va con inercia o regresa. Al
                      cambiar `carta.id` la nueva monta y sube desde la pila. */}
                  <motion.div
                    key={carta.id}
                    className="absolute inset-0 touch-pan-y"
                    style={reduce ? undefined : { x, rotate }}
                    drag={reduce || saliente ? false : "x"}
                    dragDirectionLock
                    dragElastic={0.9}
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={onDragEnd}
                    initial={
                      reduce ? false : { opacity: 0, scale: 0.94, y: 22 }
                    }
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      transition: reduce ? { duration: 0.12 } : SPRING_ENTRA,
                    }}
                  >
                    {/* Sombra que se abre cuando levantas la carta (solo
                        transform/opacity). */}
                    {!reduce && (
                      <motion.div
                        aria-hidden
                        className="absolute inset-x-7 bottom-2 top-12 rounded-carta bg-black/60 blur-2xl"
                        style={{
                          zIndex: -1,
                          opacity: sombraOpacidad,
                          scale: sombraEscala,
                        }}
                      />
                    )}
                    <Carta3D
                      carta={carta}
                      deck={deck}
                      volteada={volteada}
                      onVoltear={volteada ? () => salir(-1) : voltear}
                    />
                  </motion.div>

                  {/* Carta saliente: vuela encima mientras la de abajo ya se ve. */}
                  {saliente && (
                    <CartaSaliente
                      info={saliente}
                      deck={deck}
                      onDone={() => setSaliente(null)}
                    />
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Controles (ocultos en transición y al terminar) */}
        {listo && !anuncio && !termino && carta && (
          <div className="mt-auto">
            {/* Altura fija: el texto cambia pero no mueve nada debajo. Enseña
                que se puede deslizar (y volver a la anterior). */}
            <p className="mb-4 flex h-4 items-center justify-center text-center font-sans text-xs text-tinta/60">
              {volteada
                ? indice > 0
                  ? "Desliza ← siguiente · → anterior"
                  : "Toca o desliza ← para la siguiente"
                : "Toca para revelar · desliza para avanzar"}
            </p>
            <div className="flex items-center justify-center gap-3">
              {/* Favorita */}
              <button
                type="button"
                onClick={() => {
                  alternar(carta.id);
                  vibrar(8);
                }}
                aria-pressed={fHidratado && esFavorita(carta.id)}
                aria-label={
                  esFavorita(carta.id)
                    ? "Quitar de favoritas"
                    : "Guardar en favoritas"
                }
                className="flex h-14 w-14 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-xl transition-colors"
                style={{
                  color:
                    fHidratado && esFavorita(carta.id)
                      ? deck.colors.ui
                      : "rgba(42,35,32,0.45)",
                }}
              >
                {fHidratado && esFavorita(carta.id) ? "♥" : "♡"}
              </button>

              {/* Acción principal: revelar o avanzar */}
              <button
                type="button"
                onClick={volteada ? () => salir(-1) : voltear}
                className="flex h-14 flex-1 items-center justify-center rounded-full font-display text-base font-extrabold transition-transform active:scale-95"
                style={{
                  backgroundColor: deck.colors.ui,
                  color: deck.colors.uiInk,
                }}
              >
                {volteada ? "Siguiente" : "Voltear carta"}
              </button>
            </div>

            {/* Saltar: solo tiene sentido antes de revelar. Al voltear, "Siguiente"
                ya avanza, así que lo ocultamos para no duplicar — pero su espacio
                queda reservado (no hay layout shift, misma posición). */}
            <button
              type="button"
              onClick={() => salir(-1)}
              aria-hidden={volteada}
              tabIndex={volteada ? -1 : 0}
              className="mx-auto mt-3 flex h-11 items-center justify-center rounded-full border border-black/15 px-6 font-sans text-sm font-semibold text-tinta/60 transition-colors hover:border-black/30 hover:text-tinta"
              style={{
                opacity: volteada ? 0 : 1,
                pointerEvents: volteada ? "none" : "auto",
              }}
            >
              Saltar esta carta
            </button>

            {/* Toggles de sesión (retos y +18). Reservan su espacio desde el
                inicio; no mutan al voltear la carta. */}
            {(tieneRetos || deck.adulto) && (
              <div className="mt-4 flex flex-col items-center gap-2.5">
                {tieneRetos && (
                  <TogglePref
                    activo={incluirRetos}
                    onToggle={alternarRetos}
                    color={deck.colors.ui}
                    label="Incluir retos"
                  />
                )}
                {deck.adulto && (
                  <TogglePref
                    activo={incluirExplicitas}
                    onToggle={alternarExplicitas}
                    color={deck.colors.ui}
                    label="Incluir cartas explícitas 18+"
                  />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

function TogglePref({
  activo,
  onToggle,
  color,
  label,
}: {
  activo: boolean;
  onToggle: () => void;
  color: string;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={activo}
      className="flex items-center justify-center gap-2 font-sans text-xs text-tinta/50"
    >
      <span
        className="flex h-4 w-7 items-center rounded-full p-0.5 transition-colors"
        style={{ backgroundColor: activo ? color : "rgba(0,0,0,0.15)" }}
      >
        <span
          className="h-3 w-3 rounded-full bg-crema transition-transform"
          style={{ transform: activo ? "translateX(12px)" : "translateX(0)" }}
        />
      </span>
      {label}
    </button>
  );
}

const TRANSICION: Record<Nivel, { titulo: string; texto: string }> = {
  ligero: { titulo: "", texto: "" },
  medio: {
    titulo: "Suben de nivel",
    texto:
      "Ya entraron en calor. Vienen preguntas un poco más personales. ¿Le seguimos?",
  },
  profundo: {
    titulo: "Lo más hondo",
    texto:
      "Ahora sí, preguntas para bajar la guardia. Solo si el grupo ya está en confianza.",
  },
};

function TransicionNivel({
  deck,
  nivel,
  onSeguir,
}: {
  deck: DeckMeta;
  nivel: Nivel;
  onSeguir: () => void;
}) {
  const { titulo, texto } = TRANSICION[nivel];
  const { papel, tinta, ui, uiInk, motivo } = deck.colors;
  return (
    <motion.div
      className="mx-auto w-full max-w-[22rem]"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* La transición es una carta más del mazo, no una pantalla aparte */}
      <div
        className="textura-naipe relative flex aspect-[2.5/3.5] flex-col items-center justify-center overflow-hidden rounded-carta px-7 text-center shadow-carta"
        style={{ backgroundColor: papel, color: tinta, boxShadow: BISEL }}
      >
        <Motivo
          tipo={deck.motivo}
          color={motivo}
          className="pointer-events-none absolute -right-8 -top-8 h-36 w-36"
          style={{ opacity: 0.14 }}
        />
        <span
          className="relative z-10 rounded-full px-4 py-1.5 font-display text-xs font-black uppercase tracking-wider"
          style={{ backgroundColor: ui, color: uiInk }}
        >
          {titulo}
        </span>
        <p className="relative z-10 mt-6 max-w-[15rem] text-balance font-display text-2xl font-extrabold leading-tight">
          {texto}
        </p>
        <button
          type="button"
          onClick={onSeguir}
          className="relative z-10 mt-8 rounded-full px-9 py-3 font-display text-base font-extrabold transition-transform active:scale-95"
          style={{ backgroundColor: ui, color: uiInk }}
        >
          Le seguimos
        </button>
      </div>
    </motion.div>
  );
}

function EntradaMazo({
  deck,
  onEntrar,
}: {
  deck: DeckMeta;
  onEntrar: (m: Modo) => void;
}) {
  const { papel, tinta, ui, uiInk, motivo } = deck.colors;
  const esAmbos = deck.audiencia === "ambos";
  return (
    <main className="bg-fieltro flex min-h-[100dvh] flex-col px-5 pb-8 pt-5">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
        {/* top-bar persistente, como en el juego */}
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-sans text-sm text-tinta/60 transition-colors hover:text-tinta"
            aria-label="Volver a los mazos"
          >
            <span aria-hidden>←</span> Mazos
          </Link>
          <p className="flex-1 truncate text-center font-display text-base font-extrabold leading-none text-tinta">
            {deck.nombre}
          </p>
          <span className="w-[52px] text-right font-display text-sm font-bold text-tinta/50">
            {deck.adulto ? "+18" : ""}
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center">
          {/* La entrada también es una carta del mazo */}
          <div className="mx-auto w-full max-w-[20rem]">
            <div
              className="textura-naipe relative flex flex-col items-center overflow-hidden rounded-carta px-7 py-9 text-center shadow-carta"
              style={{ backgroundColor: papel, color: tinta, boxShadow: BISEL }}
            >
              <Motivo
                tipo={deck.motivo}
                color={motivo}
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40"
                style={{ opacity: 0.14 }}
              />
              {deck.adulto && (
                <span
                  className="relative z-10 rounded-full px-3 py-1 font-display text-xs font-black uppercase tracking-wider"
                  style={{ backgroundColor: ui, color: uiInk }}
                >
                  Solo +18
                </span>
              )}
              <h1
                className={`relative z-10 font-display text-3xl font-black ${deck.adulto ? "mt-4" : ""}`}
              >
                {deck.nombre}
              </h1>
              {deck.adulto && (
                <p className="relative z-10 mx-auto mt-3 max-w-[16rem] text-balance font-sans text-sm leading-relaxed">
                  Sube de tono poco a poco: empieza ligero y se va poniendo
                  atrevido. Las cartas explícitas vienen ocultas tras un
                  interruptor y solo salen si ustedes quieren.
                </p>
              )}

              {esAmbos ? (
                <>
                  <p
                    className="relative z-10 mt-6 font-display text-sm font-bold uppercase tracking-[0.12em]"
                    style={{ opacity: 0.65 }}
                  >
                    ¿Cómo están jugando?
                  </p>
                  <div className="relative z-10 mt-3 flex gap-3">
                    <button
                      type="button"
                      onClick={() => onEntrar("pareja")}
                      className="rounded-full px-6 py-3 font-display text-base font-extrabold transition-transform active:scale-95"
                      style={{ backgroundColor: tinta, color: papel }}
                    >
                      En pareja
                    </button>
                    <button
                      type="button"
                      onClick={() => onEntrar("grupo")}
                      className="rounded-full px-6 py-3 font-display text-base font-extrabold transition-transform active:scale-95"
                      style={{ backgroundColor: tinta, color: papel }}
                    >
                      En grupo
                    </button>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onEntrar(deck.audiencia === "pareja" ? "pareja" : "grupo")
                  }
                  className="relative z-10 mt-7 rounded-full px-10 py-3 font-display text-lg font-extrabold transition-transform active:scale-95"
                  style={{ backgroundColor: ui, color: uiInk }}
                >
                  Entrar
                </button>
              )}
            </div>
          </div>
          <Link
            href="/"
            className="mt-5 font-sans text-sm text-tinta/50 hover:text-tinta"
          >
            Mejor elijo otro mazo
          </Link>
        </div>
      </div>
    </main>
  );
}

function FinDeMazo({
  deck,
  onReiniciar,
  onEmpezarDeCero,
}: {
  deck: DeckMeta;
  onReiniciar: () => void;
  onEmpezarDeCero: () => void;
}) {
  return (
    <motion.div
      className="flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="font-display text-4xl font-black text-tinta">
        Llegaron al final
      </h2>
      <p className="mt-3 max-w-xs text-balance font-sans text-sm leading-relaxed text-tinta/60">
        Terminaron el mazo {deck.nombre}. Las mejores conversaciones suelen
        empezar justo después de la última carta.
      </p>
      <div className="mt-8 flex flex-col items-stretch gap-3">
        <button
          type="button"
          onClick={onReiniciar}
          className="h-12 rounded-full px-8 font-display font-extrabold"
          style={{ backgroundColor: deck.colors.ui, color: deck.colors.uiInk }}
        >
          Barajar de nuevo
        </button>
        <Link
          href="/"
          className="h-12 rounded-full border border-black/15 px-8 py-3 font-sans text-tinta/70"
        >
          Elegir otro mazo
        </Link>
        <button
          type="button"
          onClick={onEmpezarDeCero}
          className="mt-1 font-sans text-xs text-tinta/45 underline-offset-4 hover:text-tinta/70 hover:underline"
        >
          Borrar lo visto y empezar de cero
        </button>
      </div>

      {/* Embudo al café: en el pico emocional, después de jugar */}
      <div className="mt-12 flex max-w-xs flex-col items-center gap-3 border-t border-black/10 pt-8">
        <p className="text-balance font-sans text-sm leading-relaxed text-tinta/70">
          Entre Nos es gratis y sin anuncios. Lo hice yo solo, por gusto. Si te
          sacó una buena plática (o una lágrima), me invitas una chela.
        </p>
        <CervezaButton origen="fin-de-mazo" />
        <p className="font-sans text-[0.68rem] text-tinta/55">
          Con una basta. En serio. Gracias por llegar hasta aquí.
        </p>
      </div>
    </motion.div>
  );
}
