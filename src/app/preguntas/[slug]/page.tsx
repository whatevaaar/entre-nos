import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck } from "@/data/decks";
import { LISTAS, cartasDeLista } from "@/lib/listas";

export function generateStaticParams() {
  return Object.keys(LISTAS).map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const lista = LISTAS[params.slug];
  if (!lista) return { title: "Lista no encontrada" };
  const n = cartasDeLista(params.slug).length;
  const title = `${n} ${lista.tituloBase.toLowerCase()} | Entre Nos`;
  return {
    title: `${lista.tituloBase} (${n}) | Entre Nos`,
    description: lista.description,
    alternates: { canonical: `/preguntas/${lista.slug}` },
    openGraph: {
      title,
      description: lista.description,
      url: `/preguntas/${lista.slug}`,
    },
  };
}

export default function ListaPage({ params }: { params: { slug: string } }) {
  const lista = LISTAS[params.slug];
  if (!lista) notFound();

  const cartas = cartasDeLista(params.slug);
  const mazos = lista.mazos.map(getDeck).filter(Boolean);

  return (
    <main className="bg-fieltro min-h-[100dvh] px-5 pb-16 pt-10">
      <div className="mx-auto w-full max-w-2xl">
        <nav className="mb-6 font-sans text-sm text-tinta/50">
          <Link href="/mazos" className="hover:text-tinta">
            Mazos
          </Link>{" "}
          <span aria-hidden>/</span> Guías
        </nav>

        <header>
          <h1 className="font-display text-3xl font-black leading-tight tracking-tight text-tinta sm:text-4xl">
            {cartas.length} {lista.h1}
          </h1>
          <p className="mt-4 text-balance font-sans text-base leading-relaxed text-tinta/70">
            {lista.intro}
          </p>
        </header>

        {/* La lista (texto indexable) */}
        <ol className="mt-8 flex flex-col gap-2.5">
          {cartas.map((carta, i) => (
            <li
              key={carta.id}
              className="flex items-start gap-3.5 rounded-2xl border border-black/[0.06] bg-cremaSuave px-5 py-3.5"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tinta font-display text-xs font-black text-crema">
                {i + 1}
              </span>
              <span className="font-display text-[1.05rem] font-semibold leading-snug text-tinta">
                {carta.texto}
              </span>
            </li>
          ))}
        </ol>

        {/* Mazos relacionados (enlace interno) */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold text-tinta">
            Juega el mazo completo
          </h2>
          <p className="mt-1 font-sans text-sm text-tinta/55">
            Estas son solo una muestra. Baraja el mazo entero y juega en
            persona:
          </p>
          <ul className="mt-5 flex flex-col gap-3">
            {mazos.map((deck) => (
              <li key={deck!.id}>
                <Link
                  href={`/mazos/${deck!.id}`}
                  className="flex items-center justify-between rounded-2xl border px-5 py-4"
                  style={{
                    backgroundColor: `${deck!.colors.papel}3d`,
                    borderColor: `${deck!.colors.ui}80`,
                  }}
                >
                  <span className="font-display font-extrabold text-tinta">
                    {deck!.nombre}
                    {deck!.adulto ? " · +18" : ""}
                  </span>
                  <span
                    className="font-display text-sm font-bold"
                    style={{ color: deck!.colors.ui }}
                  >
                    Ver mazo →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-black/10 pt-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-tinta px-9 py-3.5 font-display text-lg font-extrabold text-crema"
          >
            Jugar ahora
          </Link>
          <Link
            href="/mazos"
            className="font-sans text-sm text-tinta/55 hover:text-tinta"
          >
            Ver todos los mazos
          </Link>
        </div>
      </div>
    </main>
  );
}
