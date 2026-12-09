import { describe, it, expect } from "vitest";
import { DECKS } from "@/data/decks";
import { getCartas } from "@/lib/content";
import { ORDEN_NIVEL, ETIQUETA_TIPO, type Carta } from "@/lib/types";

const NIVELES = Object.keys(ORDEN_NIVEL);
const TIPOS = Object.keys(ETIQUETA_TIPO);

describe("integridad del contenido de las cartas", () => {
  it("cada deck tiene al menos 40 cartas", () => {
    for (const deck of DECKS) {
      expect(getCartas(deck.id).length, deck.id).toBeGreaterThanOrEqual(40);
    }
  });

  it("cada carta cumple el esquema (id, nivel, tipo, texto)", () => {
    for (const deck of DECKS) {
      for (const carta of getCartas(deck.id)) {
        expect(typeof carta.id, `${deck.id} id`).toBe("string");
        expect(carta.id.length).toBeGreaterThan(0);
        expect(NIVELES, `${carta.id} nivel`).toContain(carta.nivel);
        expect(TIPOS, `${carta.id} tipo`).toContain(carta.tipo);
        expect(typeof carta.texto).toBe("string");
        expect(carta.texto.trim().length, `${carta.id} texto`).toBeGreaterThan(
          0,
        );
      }
    }
  });

  it("los ids son únicos dentro de cada deck y entre todos los decks", () => {
    const globales = new Set<string>();
    for (const deck of DECKS) {
      const ids = getCartas(deck.id).map((c) => c.id);
      expect(new Set(ids).size, `${deck.id} ids duplicados`).toBe(ids.length);
      for (const id of ids) {
        expect(globales.has(id), `id repetido entre decks: ${id}`).toBe(false);
        globales.add(id);
      }
    }
  });

  it("solo el deck picante usa el flag `explicito` y mantiene su conteo", () => {
    for (const deck of DECKS) {
      const explicitas = getCartas(deck.id).filter(
        (c: Carta) => c.explicito === true,
      );
      if (deck.id === "picante") {
        expect(explicitas.length, "picante explícitas").toBe(7);
        expect(explicitas.every((c) => c.nivel === "profundo")).toBe(true);
      } else {
        expect(explicitas.length, `${deck.id} no debe tener explícitas`).toBe(
          0,
        );
      }
    }
  });

  it("los ids de carta empiezan con el prefijo de su deck", () => {
    for (const deck of DECKS) {
      for (const carta of getCartas(deck.id)) {
        expect(carta.id.startsWith(`${deck.id}-`), carta.id).toBe(true);
      }
    }
  });

  it("cada deck declara una audiencia válida", () => {
    for (const deck of DECKS) {
      expect(["pareja", "grupo", "ambos"], deck.id).toContain(deck.audiencia);
    }
  });

  it("el flag `solo` (si existe) es un modo válido y solo en decks configurables", () => {
    for (const deck of DECKS) {
      for (const carta of getCartas(deck.id)) {
        if (carta.solo === undefined) continue;
        expect(["pareja", "grupo"], `${carta.id} solo`).toContain(carta.solo);
        // Marcar `solo` en un deck de audiencia fija no sirve de nada.
        expect(deck.audiencia, `${carta.id} en deck no configurable`).toBe(
          "ambos",
        );
      }
    }
  });
});
