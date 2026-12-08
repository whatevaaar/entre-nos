import { describe, it, expect } from "vitest";
import { LISTAS, cartasDeLista } from "./listas";

describe("cartasDeLista", () => {
  it("devuelve [] para un slug desconocido", () => {
    expect(cartasDeLista("no-existe")).toEqual([]);
  });

  it("cada lista resuelve a cartas (más de una)", () => {
    for (const slug of Object.keys(LISTAS)) {
      expect(cartasDeLista(slug).length, slug).toBeGreaterThan(1);
    }
  });

  it("no repite cartas (ids únicos)", () => {
    for (const slug of Object.keys(LISTAS)) {
      const cartas = cartasDeLista(slug);
      const ids = cartas.map((c) => c.id);
      expect(new Set(ids).size, slug).toBe(ids.length);
    }
  });

  it("nunca incluye cartas explícitas", () => {
    for (const slug of Object.keys(LISTAS)) {
      expect(
        cartasDeLista(slug).some((c) => c.explicito),
        slug,
      ).toBe(false);
    }
  });

  it("solo incluye cartas de los niveles declarados en las fuentes", () => {
    for (const [slug, lista] of Object.entries(LISTAS)) {
      const nivelesPermitidos = new Set(lista.fuentes.map((f) => f.nivel));
      for (const carta of cartasDeLista(slug)) {
        expect(nivelesPermitidos.has(carta.nivel), `${slug}:${carta.id}`).toBe(
          true,
        );
      }
    }
  });
});
