import { describe, it, expect } from "vitest";
import { barajar, construirMazo, reconstruirMazo } from "./shuffle";
import { ORDEN_NIVEL, type Carta, type Nivel } from "./types";

function carta(id: string, nivel: Nivel, extra: Partial<Carta> = {}): Carta {
  return { id, nivel, tipo: "pregunta", texto: `pregunta ${id}`, ...extra };
}

const mazo: Carta[] = [
  carta("l1", "ligero"),
  carta("l2", "ligero"),
  carta("l3", "ligero"),
  carta("m1", "medio"),
  carta("m2", "medio"),
  carta("p1", "profundo"),
  carta("p2", "profundo"),
];

describe("barajar", () => {
  it("no muta el arreglo original", () => {
    const original = [1, 2, 3, 4, 5];
    const copia = [...original];
    barajar(original);
    expect(original).toEqual(copia);
  });

  it("conserva exactamente los mismos elementos", () => {
    const out = barajar(mazo);
    expect(out).toHaveLength(mazo.length);
    expect(new Set(out.map((c) => c.id))).toEqual(
      new Set(mazo.map((c) => c.id)),
    );
  });
});

describe("construirMazo", () => {
  it("incluye todas las cartas una sola vez (sin repetir)", () => {
    const out = construirMazo(mazo, new Set());
    expect(out).toHaveLength(mazo.length);
    expect(new Set(out.map((c) => c.id)).size).toBe(mazo.length);
  });

  it("respeta el orden de niveles: ligero → medio → profundo", () => {
    const out = construirMazo(mazo, new Set());
    const niveles = out.map((c) => ORDEN_NIVEL[c.nivel]);
    const ordenado = [...niveles].sort((a, b) => a - b);
    expect(niveles).toEqual(ordenado);
  });

  it("prioriza las no vistas antes que las vistas dentro de cada nivel", () => {
    const vistas = new Set(["l1", "m1", "p1"]);
    const out = construirMazo(mazo, vistas);
    const ligero = out.filter((c) => c.nivel === "ligero").map((c) => c.id);
    // l1 está vista → debe ir después de las no vistas (l2, l3)
    expect(ligero.indexOf("l1")).toBe(ligero.length - 1);
    const medio = out.filter((c) => c.nivel === "medio").map((c) => c.id);
    expect(medio.indexOf("m1")).toBe(medio.length - 1);
  });

  it("maneja un mazo vacío sin romperse", () => {
    expect(construirMazo([], new Set())).toEqual([]);
  });
});

describe("reconstruirMazo (toggle +18 / retos a media sesión)", () => {
  // Base sin explícitas (como el mazo picante con +18 apagado).
  const base = [
    carta("l1", "ligero"),
    carta("l2", "ligero"),
    carta("l3", "ligero"),
    carta("m1", "medio"),
    carta("m2", "medio"),
    carta("p1", "profundo"),
    carta("p2", "profundo"),
  ];
  // Cartas +18 que se suman al activar el toggle (nivel profundo).
  const explicitas = [
    carta("x1", "profundo", { explicito: true }),
    carta("x2", "profundo", { explicito: true }),
    carta("x3", "profundo", { explicito: true }),
  ];

  it("al activar +18 conserva la posición actual y la carta en curso", () => {
    const mazo = construirMazo(base, new Set());
    const indice = 2; // vamos en la tercera carta
    const vistas = new Set(mazo.slice(0, indice + 1).map((c) => c.id));

    const { mazo: nuevo, indice: idx } = reconstruirMazo(
      [...base, ...explicitas],
      mazo,
      indice,
      vistas,
    );

    expect(idx).toBe(indice);
    expect(nuevo[idx].id).toBe(mazo[indice].id); // misma carta en pantalla
    expect(nuevo.slice(0, indice + 1)).toEqual(mazo.slice(0, indice + 1));
  });

  it("no repite ninguna carta ya vista al reconstruir", () => {
    const mazo = construirMazo(base, new Set());
    const indice = 3;
    const vistas = new Set(mazo.slice(0, indice + 1).map((c) => c.id));

    const { mazo: nuevo } = reconstruirMazo(
      [...base, ...explicitas],
      mazo,
      indice,
      vistas,
    );

    const cola = nuevo.slice(indice + 1);
    for (const c of cola) expect(vistas.has(c.id)).toBe(false);
    // Sin duplicados en todo el mazo.
    expect(new Set(nuevo.map((c) => c.id)).size).toBe(nuevo.length);
  });

  it("mezcla las cartas +18 nuevas en lo que queda del mazo", () => {
    const mazo = construirMazo(base, new Set());
    const indice = 1;
    const vistas = new Set(mazo.slice(0, indice + 1).map((c) => c.id));

    const { mazo: nuevo } = reconstruirMazo(
      [...base, ...explicitas],
      mazo,
      indice,
      vistas,
    );

    const colaIds = nuevo.slice(indice + 1).map((c) => c.id);
    for (const x of explicitas) expect(colaIds).toContain(x.id);
    // Y respetan el orden de niveles en la cola.
    const nivelesCola = nuevo
      .slice(indice + 1)
      .map((c) => ORDEN_NIVEL[c.nivel]);
    expect(nivelesCola).toEqual([...nivelesCola].sort((a, b) => a - b));
  });

  it("al desactivar +18 quita las explícitas no vistas, sin tocar posición", () => {
    // Mazo con explícitas incluidas.
    const mazoConX = construirMazo([...base, ...explicitas], new Set());
    const indice = 2;
    const vistas = new Set(mazoConX.slice(0, indice + 1).map((c) => c.id));

    const { mazo: nuevo, indice: idx } = reconstruirMazo(
      base, // nueva base sin explícitas
      mazoConX,
      indice,
      vistas,
    );

    expect(idx).toBe(indice);
    const colaIds = nuevo.slice(indice + 1).map((c) => c.id);
    // Ninguna explícita no vista debe quedar en la cola.
    for (const x of explicitas) {
      if (!vistas.has(x.id)) expect(colaIds).not.toContain(x.id);
    }
  });
});
