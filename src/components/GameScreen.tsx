"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import type { Carta, DeckMeta } from "@/lib/types";
import { ETIQUETA_NIVEL } from "@/lib/types";
import { getCartas } from "@/lib/content";
import { construirMazo } from "@/lib/shuffle";
import { useVistas, useFavoritas } from "@/lib/storage";
import { track } from "@vercel/analytics";
import { vibrar } from "@/lib/haptics";
import { compartirCarta } from "@/lib/compartir";
import Carta3D from "./Carta3D";
import CervezaButton from "./CervezaButton";

export default function GameScreen({ deck }: { deck: DeckMeta }) {
  const reduce = useReducedMotion();
  const todas = useMemo(() => getCartas(deck.id), [deck.id]);
  const { vistas, marcarVista, hidratado: vHidratado } = useVistas(deck.id);
  const { esFavorita, alternar, hidratado: fHidratado } = useFavoritas();

  const [incluirExplicitas, setIncluirExplicitas] = useState(false);
  const [mazo, setMazo] = useState<Carta[]>([]);
  const [indice, setIndice] = useState(0);
  const [volteada, setVolteada] = useState(false);
  const [salida, setSalida] = useState(-1);
  const [nivelAnterior, setNivelAnterior] = useState<string | null>(null);

  // Construye el mazo una vez hidratado el estado persistido.
  useEffect(() => {
    if (!vHidratado) return;
    const base = deck.adulto && !incluirExplicitas
      ? todas.filter((c) => !c.explicito)
      : todas;
    setMazo(construirMazo(base, new Set(vistas)));
    setIndice(0);
    setVolteada(false);
    // No dependemos de `vistas` para no rebarajar a media sesión.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vHidratado, incluirExplicitas, deck.id]);

  const carta = mazo[indice];
  const total = mazo.length;
  const termino = vHidratado && total > 0 && indice >= total;

  // Banner al cambiar de nivel.
  useEffect(() => {
    if (carta) setNivelAnterior(carta.nivel);
  }, [carta]);
  const cambioNivel =
    carta && nivelAnterior !== null && carta.nivel !== nivelAnterior;

  function voltear() {
    if (!carta) return;
    setVolteada((v) => {
      const nueva = !v;
      if (nueva) {
        vibrar(14);
        marcarVista(carta.id);
      }
      return nueva;
    });
  }

  function avanzar() {
    setSalida(-1);
    setVolteada(false);
    setIndice((i) => i + 1);
    vibrar(8);
  }

  async function compartir() {
    if (!carta) return;
    vibrar(8);
    const r = await compartirCarta(carta, deck);
    if (r !== "error") track("carta_compartida", { deck: deck.id, resultado: r });
  }

  function reiniciar() {
    const base = deck.adulto && !incluirExplicitas
      ? todas.filter((c) => !c.explicito)
      : todas;
    setMazo(construirMazo(base, new Set(vistas)));
    setIndice(0);
    setVolteada(false);
  }

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -90 || info.velocity.x < -500) {
      setSalida(-1);
      setVolteada(false);
      setIndice((i) => i + 1);
      vibrar(8);
    } else if (info.offset.x > 90 && indice > 0) {
      setSalida(1);
      setVolteada(false);
      setIndice((i) => i - 1);
    }
  }

  const progreso = total > 0 ? Math.min(indice, total) / total : 0;

  return (
    <main
      className="bg-fieltro flex min-h-[100dvh] flex-col px-5 pb-8 pt-5"
      style={
        {
          // acento del deck para detalles de UI
          ["--acc" as string]: deck.colors.ui,
        } as React.CSSProperties
      }
    >
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
        {/* Barra superior */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-sans text-sm text-tinta/60 transition-colors hover:text-tinta"
            aria-label="Volver a los mazos"
          >
            <span aria-hidden>←</span> Mazos
          </Link>
          <div className="text-center">
            <p className="font-display text-base font-extrabold leading-none text-tinta">
              {deck.nombre}
            </p>
          </div>
          <span className="w-[52px] text-right font-sans text-sm tabular-nums text-tinta/50">
            {total > 0 ? `${Math.min(indice + 1, total)}/${total}` : "—"}
          </span>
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
          {!vHidratado && (
            <div className="aspect-[2.5/3.5] w-full max-w-[22rem] animate-pulse rounded-carta bg-black/5" />
          )}

          {vHidratado && !termino && carta && (
            // Contenedor estable y centrado; el drag vive DENTRO (si el
            // elemento con drag es también el centrado por flex, framer
            // recalcula mal su origen y descentra la carta tras el tap).
            <div className="mx-auto w-full max-w-[22rem]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={carta.id}
                  className="w-full"
                  drag={reduce ? false : "x"}
                  dragSnapToOrigin
                  dragElastic={0.18}
                  dragMomentum={false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={onDragEnd}
                  initial={
                    reduce ? false : { opacity: 0, scale: 0.92, x: -salida * 60 }
                  }
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={
                    reduce
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.9, x: salida * 320, rotate: salida * 8 }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <Carta3D
                    carta={carta}
                    deck={deck}
                    volteada={volteada}
                    onVoltear={voltear}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {termino && (
            <FinDeMazo deck={deck} onReiniciar={reiniciar} />
          )}

          {/* Banner de cambio de nivel */}
          <AnimatePresence>
            {cambioNivel && volteada && carta && (
              <motion.div
                key={`nivel-${carta.nivel}`}
                className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <span
                  className="rounded-full px-4 py-1.5 font-display text-xs font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: deck.colors.ui,
                    color: deck.colors.uiInk,
                  }}
                >
                  {ETIQUETA_NIVEL[carta.nivel]}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controles */}
        {vHidratado && !termino && carta && (
          <div className="mt-auto">
            <p className="mb-4 text-center font-sans text-xs text-tinta/40">
              {volteada
                ? "Desliza ← para la siguiente"
                : "Toca la carta para revelar"}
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
                className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-lg transition-colors"
                style={{
                  color:
                    fHidratado && esFavorita(carta.id)
                      ? deck.colors.ui
                      : "rgba(42,35,32,0.45)",
                }}
              >
                {fHidratado && esFavorita(carta.id) ? "♥" : "♡"}
              </button>

              {/* Compartir carta como imagen (solo al revelar) */}
              {volteada && (
                <button
                  type="button"
                  onClick={compartir}
                  aria-label="Compartir esta carta como imagen"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-tinta/55 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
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
              )}

              {/* Acción principal: revelar o avanzar */}
              <button
                type="button"
                onClick={volteada ? avanzar : voltear}
                className="flex h-14 flex-1 items-center justify-center rounded-full font-display text-base font-extrabold transition-transform active:scale-95"
                style={{
                  backgroundColor: deck.colors.ui,
                  color: deck.colors.uiInk,
                }}
              >
                {volteada ? "Siguiente" : "Voltear carta"}
              </button>
            </div>

            {/* Saltar, discreto: nunca debe gritar más que jugar */}
            <button
              type="button"
              onClick={avanzar}
              className="mx-auto mt-3 block font-sans text-xs text-tinta/45 underline-offset-4 hover:underline"
            >
              Saltar esta carta
            </button>

            {/* Toggle de explícitas (solo deck adulto) */}
            {deck.adulto && (
              <button
                type="button"
                onClick={() => setIncluirExplicitas((v) => !v)}
                className="mt-4 flex w-full items-center justify-center gap-2 font-sans text-xs text-tinta/50"
              >
                <span
                  className="flex h-4 w-7 items-center rounded-full p-0.5 transition-colors"
                  style={{
                    backgroundColor: incluirExplicitas
                      ? deck.colors.ui
                      : "rgba(0,0,0,0.15)",
                  }}
                >
                  <span
                    className="h-3 w-3 rounded-full bg-crema transition-transform"
                    style={{
                      transform: incluirExplicitas
                        ? "translateX(12px)"
                        : "translateX(0)",
                    }}
                  />
                </span>
                Incluir cartas explícitas 18+ (reinicia el mazo)
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

function FinDeMazo({
  deck,
  onReiniciar,
}: {
  deck: DeckMeta;
  onReiniciar: () => void;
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
      </div>

      {/* Embudo al café: en el pico emocional, después de jugar */}
      <div className="mt-12 flex max-w-xs flex-col items-center gap-3 border-t border-black/10 pt-8">
        <p className="text-balance font-sans text-sm leading-relaxed text-tinta/70">
          Entre Nos es gratis y sin anuncios. Lo hice yo solo, por gusto. Si te
          sacó una buena plática (o una lágrima), me invitas una chela.
        </p>
        <CervezaButton origen="fin-de-mazo" />
        <p className="font-sans text-[0.68rem] text-tinta/40">
          Con una basta. En serio. Gracias por llegar hasta aquí.
        </p>
      </div>
    </motion.div>
  );
}
