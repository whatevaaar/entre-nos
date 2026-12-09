import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DECKS, getDeck } from "@/data/decks";
import { getCartas, contarCartas } from "@/lib/content";
import { SEO_MAZO, muestraPorNivel } from "@/lib/seo";
import { ETIQUETA_NIVEL, type Nivel } from "@/lib/types";
import Reverso from "@/components/Reverso";

export function generateStaticParams() {
  return DECKS.map((d) => ({ id: d.id }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const deck = getDeck(params.id);
  const seo = SEO_MAZO[params.id];
  if (!deck || !seo) return { title: "Mazo no encontrado" };
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: `/mazos/${deck.id}` },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `/mazos/${deck.id}`,
    },
  };
}

const NIVELES: Nivel[] = ["ligero", "medio", "profundo"];

export default function MazoLanding({ params }: { params: { id: string } }) {
  const deck = getDeck(params.id);
  const seo = SEO_MAZO[params.id];
  if (!deck || !seo) notFound();

  const muestra = muestraPorNivel(getCartas(deck.id), 6);
  const total = contarCartas(deck.id);

  return (
    <main className="bg-fieltro min-h-[100dvh] px-5 pb-16 pt-10">
      <div className="mx-auto w-full max-w-2xl">
        <nav className="mb-6 font-sans text-sm text-tinta/50">
          <Link href="/mazos" className="hover:text-tinta">
            Mazos
          </Link>{" "}
          <span aria-hidden>/</span> {deck.nombre}
        </nav>

        <header
          className="flex flex-col items-center rounded-[2rem] border p-7 text-center"
          style={{
            backgroundColor: `${deck.colors.papel}26`,
            borderColor: `${deck.colors.ui}40`,
          }}
        >
          <div className="mb-6 w-[150px]">
            <Reverso deck={deck} />
          </div>
          <p
            className="font-display text-[0.72rem] font-bold uppercase tracking-[0.2em]"
            style={{ color: deck.colors.ui }}
          >
            {deck.nombre}
            {deck.adulto ? " · +18" : ""}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black leading-tight tracking-tight text-tinta sm:text-4xl">
            {seo.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance font-sans text-base leading-relaxed text-tinta/70">
            {seo.intro}
          </p>
          <Link
            href={`/deck/${deck.id}`}
            className="mt-7 inline-flex items-center justify-center rounded-full px-9 py-3.5 font-display text-lg font-extrabold"
            style={{
              backgroundColor: deck.colors.ui,
              color: deck.colors.uiInk,
            }}
          >
            Jugar {deck.nombre}
          </Link>
        </header>

        {/* Preguntas de muestra (texto indexable) */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold text-tinta">
            Algunas preguntas de este mazo
          </h2>
          <p className="mt-1 font-sans text-sm text-tinta/55">
            Una muestra de las {total} cartas, de lo ligero a lo profundo.
          </p>

          <div className="mt-6 flex flex-col gap-8">
            {NIVELES.map((nivel) => {
              const delNivel = muestra.filter((c) => c.nivel === nivel);
              if (!delNivel.length) return null;
              return (
                <div key={nivel}>
                  <h3
                    className="mb-3 font-display text-xs font-bold uppercase tracking-[0.18em]"
                    style={{ color: deck.colors.ui }}
                  >
                    {ETIQUETA_NIVEL[nivel]}
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {delNivel.map((carta) => (
                      <li
                        key={carta.id}
                        className="rounded-2xl rounded-l-md border-l-4 px-5 py-3.5 font-display text-[1.05rem] font-semibold leading-snug text-tinta"
                        style={{
                          backgroundColor: `${deck.colors.papel}33`,
                          borderColor: deck.colors.ui,
                        }}
                      >
                        {carta.texto}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ corto */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold text-tinta">
            Preguntas frecuentes
          </h2>
          <div className="mt-4 flex flex-col gap-4">
            <div>
              <h3 className="font-display text-base font-bold text-tinta">
                {seo.faqP}
              </h3>
              <p className="mt-1 font-sans text-sm leading-relaxed text-tinta/70">
                {seo.faqR}
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-tinta">
                ¿Es gratis?
              </h3>
              <p className="mt-1 font-sans text-sm leading-relaxed text-tinta/70">
                Sí. Entre Nos es gratis, sin anuncios y sin crear cuenta.
                Funciona incluso sin internet una vez que lo abres.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-black/10 pt-10 text-center">
          <Link
            href={`/deck/${deck.id}`}
            className="inline-flex items-center justify-center rounded-full px-9 py-3.5 font-display text-lg font-extrabold"
            style={{
              backgroundColor: deck.colors.ui,
              color: deck.colors.uiInk,
            }}
          >
            Empezar a jugar
          </Link>
          <Link
            href="/mazos"
            className="font-sans text-sm text-tinta/55 hover:text-tinta"
          >
            Ver los otros mazos
          </Link>
        </div>
      </div>
    </main>
  );
}
