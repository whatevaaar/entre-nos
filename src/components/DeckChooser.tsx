"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DECKS } from "@/data/decks";
import { contarCartas } from "@/lib/content";
import { vibrar } from "@/lib/haptics";
import type { DeckMeta } from "@/lib/types";
import Reverso from "./Reverso";
import MazoApilado from "./MazoApilado";
import CervezaButton from "./CervezaButton";
import ThemeToggle from "./ThemeToggle";

export default function DeckChooser() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [abriendo, setAbriendo] = useState<DeckMeta | null>(null);

  function abrir(deck: DeckMeta) {
    vibrar(10);
    if (reduce) {
      router.push(`/deck/${deck.id}`);
      return;
    }
    setAbriendo(deck);
    window.setTimeout(() => router.push(`/deck/${deck.id}`), 820);
  }

  return (
    <main className="bg-fieltro min-h-[100dvh] px-5 pb-16 pt-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-2 flex items-center justify-between">
          <Link
            href="/favoritas"
            aria-label="Ver mis cartas favoritas"
            className="flex h-11 items-center gap-1.5 rounded-full pr-3 font-sans text-sm text-tinta/60 transition-colors hover:text-tinta"
          >
            <span className="flex h-11 w-11 items-center justify-center text-lg">
              ♥
            </span>
            Favoritas
          </Link>
          <ThemeToggle />
        </div>
        <header className="mb-9 text-center">
          <h1 className="font-display text-[3.4rem] font-black leading-none tracking-tight text-tinta">
            Entre Nos
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-balance font-sans text-[0.95rem] leading-relaxed text-tinta/80">
            Cartas para conocerse de verdad. Un solo teléfono: pásenlo entre
            ustedes o déjenlo al centro de la mesa.
          </p>
        </header>

        <ul className="flex flex-col gap-5">
          {DECKS.map((deck, i) => (
            <li key={deck.id}>
              <motion.button
                type="button"
                onClick={() => abrir(deck)}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : i * 0.06, duration: 0.4 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center gap-4 rounded-3xl border p-4 text-left"
                style={{
                  backgroundColor: `${deck.colors.papel}3d`,
                  borderColor: `${deck.colors.ui}80`,
                }}
              >
                <div className="w-[88px] shrink-0">
                  <MazoApilado deck={deck} />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-2xl font-extrabold leading-tight text-tinta">
                    {deck.nombre}
                  </h2>
                  <p className="mt-0.5 font-display text-[0.72rem] font-bold uppercase tracking-wider text-tinta/70">
                    {deck.tagline}
                  </p>
                  <p className="mt-2 line-clamp-3 font-sans text-[0.82rem] leading-relaxed text-tinta/65">
                    {deck.descripcion}
                  </p>
                  <p className="mt-2 font-sans text-[0.7rem] font-semibold uppercase tracking-widest text-tinta/45">
                    {contarCartas(deck.id)} cartas · 3 niveles
                    {deck.adulto ? " · 18+" : ""}
                  </p>
                </div>
              </motion.button>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center font-sans text-xs text-tinta/35">
          Sin cuentas. Sin internet. Lo que se dice aquí, se queda aquí.
        </p>

        <p className="mt-4 text-center">
          <Link
            href="/mazos"
            className="font-sans text-sm text-tinta/55 underline-offset-4 hover:text-tinta hover:underline"
          >
            Conoce qué preguntas trae cada mazo →
          </Link>
        </p>

        {/* Propina */}
        <div className="mt-8 flex flex-col items-center gap-2">
          <CervezaButton />
          <p className="text-center font-sans text-[0.68rem] text-tinta/40">
            Hecho con cariño. Si te saca plática, invítame una chela.
          </p>
        </div>
      </div>

      {/* Transición de barajado al abrir un mazo */}
      <AnimatePresence>
        {abriendo && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-crema/92 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative h-[52vh] max-h-[460px] w-[37vh] max-w-[330px]">
              {[0, 1, 2, 3].map((n) => (
                <motion.div
                  key={n}
                  className="absolute inset-0 rounded-carta shadow-carta"
                  initial={{ x: 0, y: 0, rotate: 0 }}
                  animate={{
                    x: [0, (n - 1.5) * 42, 0],
                    y: [0, -10 - n * 4, 0],
                    rotate: [0, (n - 1.5) * 10, 0],
                  }}
                  transition={{
                    duration: 0.72,
                    ease: "easeInOut",
                    delay: n * 0.04,
                  }}
                >
                  <Reverso deck={abriendo} />
                </motion.div>
              ))}
              <motion.p
                className="absolute inset-x-0 -bottom-12 text-center font-display text-lg font-bold text-tinta/80"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Barajando {abriendo.nombre}…
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
