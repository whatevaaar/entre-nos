import { describe, it, expect } from "vitest";
import { barajar, construirMazo } from "./shuffle";
import { ORDEN_NIVEL, type Carta, type Nivel } from "./types";

function carta(id: string, nivel: Nivel): Carta {
  return { id, nivel, tipo: "pregunta", texto: `pregunta ${id}` };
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
