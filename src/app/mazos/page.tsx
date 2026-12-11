import type { Metadata } from "next";
import Link from "next/link";
import { DECKS } from "@/data/decks";
import { contarCartas } from "@/lib/content";
import { SEO_MAZO } from "@/lib/seo";
import { LISTAS } from "@/lib/listas";
import Reverso from "@/components/Reverso";

export const metadata: Metadata = {
  title: "Juego de preguntas para conocerse mejor",
  description:
    "6 mazos de preguntas para conocerse de verdad: amigos, parejas, primera cita, familia, conversaciones profundas y picantes. Gratis, sin registro, para jugar en persona.",
  alternates: { canonical: "/mazos" },
  openGraph: {
    title: "Juego de preguntas para conocerse mejor | Entre Nos",
    description:
      "6 mazos de preguntas para conocerse de verdad. Gratis y para jugar en persona.",
    url: "/mazos",
  },
};

export default function MazosPage() {
  return (
    <main className="bg-fieltro min-h-[100dvh] px-5 pb-16 pt-12">
      <div className="mx-auto w-full max-w-2xl">
        <header className="mb-10 text-center">
          <h1 className="font-display text-4xl font-black leading-tight tracking-tight text-tinta sm:text-5xl">
            Juego de preguntas para conocerse mejor
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance font-sans text-base leading-relaxed text-tinta/70">
            <strong>Entre Nos</strong> es un mazo digital de preguntas para que
            amigos, parejas y familia tengan conversaciones de verdad. Nada de
            trivia ni sí/no: cada carta pide una historia. Gratis, sin registro
            y se juega en persona con un solo teléfono.
          </p>
        </header>

        <ul className="flex flex-col gap-4">
          {DECKS.map((deck) => {
            const seo = SEO_MAZO[deck.id];
            return (
              <li key={deck.id}>
                <Link
                  href={`/mazos/${deck.id}`}
                  className="flex items-center gap-4 rounded-3xl border p-4"
                  style={{
                    backgroundColor: `${deck.colors.papel}3d`,
                    borderColor: `${deck.colors.ui}80`,
                  }}
                >
                  <div className="w-[72px] shrink-0">
                    <Reverso deck={deck} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-xl font-extrabold leading-tight text-tinta">
                      {seo?.h1 ?? deck.nombre}
                    </h2>
                    <p
                      className="mt-0.5 font-display text-[0.72rem] font-bold uppercase tracking-wider"
                      style={{ color: deck.colors.ui }}
                    >
                      {deck.nombre} · {contarCartas(deck.id)} cartas
                      {deck.adulto ? " · +18" : ""}
                    </p>
                    <p className="mt-2 font-sans text-[0.9rem] leading-relaxed text-tinta/65">
                      {deck.descripcion}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Guías (listas evergreen) */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-extrabold text-tinta">
            Guías de preguntas
          </h2>
          <ul className="mt-4 flex flex-col gap-2">
            {Object.values(LISTAS).map((lista) => (
              <li key={lista.slug}>
                <Link
                  href={`/preguntas/${lista.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-black/5 bg-cremaSuave px-5 py-3.5 font-display font-semibold text-tinta"
                >
                  <span className="capitalize">{lista.h1}</span>
                  <span className="text-tinta/40">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 text-center">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-tinta px-8 font-display font-extrabold text-crema"
          >
            Jugar ahora
          </Link>
        </div>
      </div>
    </main>
  );
}
