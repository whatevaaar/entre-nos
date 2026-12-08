import { describe, it, expect } from "vitest";
import { muestraPorNivel, SEO_MAZO } from "./seo";
import { DECKS } from "@/data/decks";
import type { Carta, Nivel } from "./types";

function carta(id: string, nivel: Nivel, explicito = false): Carta {
  return {
    id,
    nivel,
    tipo: "pregunta",
    texto: id,
    ...(explicito && { explicito }),
  };
}

const cartas: Carta[] = [
  ...Array.from({ length: 10 }, (_, i) => carta(`l${i}`, "ligero")),
  ...Array.from({ length: 10 }, (_, i) => carta(`m${i}`, "medio")),
  ...Array.from({ length: 10 }, (_, i) => carta(`p${i}`, "profundo")),
  carta("x1", "medio", true), // explícita, debe excluirse
];

describe("muestraPorNivel", () => {
  it("toma como máximo N por nivel", () => {
    const out = muestraPorNivel(cartas, 6);
    const porNivel = (n: Nivel) => out.filter((c) => c.nivel === n).length;
    expect(porNivel("ligero")).toBe(6);
    expect(porNivel("medio")).toBe(6);
    expect(porNivel("profundo")).toBe(6);
    expect(out).toHaveLength(18);
  });

  it("excluye cartas explícitas", () => {
    const out = muestraPorNivel(cartas, 10);
    expect(out.some((c) => c.explicito)).toBe(false);
    expect(out.some((c) => c.id === "x1")).toBe(false);
  });

  it("no falla si un nivel tiene menos cartas que N", () => {
    const pocas = [carta("l0", "ligero")];
    expect(muestraPorNivel(pocas, 6)).toHaveLength(1);
  });
});

describe("SEO_MAZO", () => {
  it("tiene una entrada por cada deck", () => {
    for (const deck of DECKS) {
      expect(SEO_MAZO[deck.id], `falta SEO para ${deck.id}`).toBeDefined();
    }
  });

  it("cada entrada trae h1, title y description no vacíos", () => {
    for (const seo of Object.values(SEO_MAZO)) {
      expect(seo.h1.length).toBeGreaterThan(0);
      expect(seo.title.length).toBeGreaterThan(0);
      expect(seo.description.length).toBeGreaterThan(0);
    }
  });
});
