import { describe, expect, it } from "vitest";
import { getProduct, KIND_LABEL, PRODUCTS, type Kind } from "@/lib/catalog";
import { BIKE_PHOTO, ZONES } from "@/lib/zones";

describe("catálogo", () => {
  it("no repite productos", () => {
    const slugs = PRODUCTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("cada categoría tiene productos", () => {
    for (const k of Object.keys(KIND_LABEL) as Kind[]) expect(PRODUCTS.some((p) => p.kind === k), k).toBe(true);
  });

  it("cada producto tiene foto oficial, descripción y versiones válidas", () => {
    for (const p of PRODUCTS) {
      expect(p.images.length, p.slug).toBeGreaterThan(0);
      for (const src of p.images) expect(src.startsWith("https://cdn.shopify.com/s/files/1/0561/0848/2729/files/"), src).toBe(true);
      expect(p.points.length, p.slug).toBeGreaterThan(0);
      if (p.options) expect(new Set(p.options.values).size, p.slug).toBe(p.options.values.length);
    }
  });

  it("no muestra precios en pesos hasta que el distribuidor los confirme", () => {
    expect(PRODUCTS.filter((p) => p.price !== undefined)).toEqual([]);
  });
});

describe("zonas de la bici", () => {
  it("cada zona apunta a productos que existen", () => {
    for (const z of ZONES) for (const slug of z.products) expect(getProduct(slug), `${z.id} → ${slug}`).toBeDefined();
  });

  it("los puntos de cada zona caen dentro de la foto", () => {
    for (const z of ZONES) {
      expect(z.spot.x, z.id).toBeGreaterThan(5);
      expect(z.spot.x, z.id).toBeLessThan(95);
      expect(z.spot.y, z.id).toBeGreaterThan(5);
      expect(z.spot.y, z.id).toBeLessThan(95);
    }
    expect(BIKE_PHOTO.width / BIKE_PHOTO.height).toBeCloseTo(4 / 3, 5);
  });

  it("cada silueta es un trazo cerrado dentro de la foto, con su etiqueta dentro del cuadro", () => {
    for (const z of ZONES) {
      expect(z.shape.startsWith("M"), z.id).toBe(true);
      expect(z.shape.trim().endsWith("Z"), z.id).toBe(true);
      const nums = (z.shape.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
      expect(Math.min(...nums), z.id).toBeGreaterThanOrEqual(0);
      expect(Math.max(...nums), z.id).toBeLessThanOrEqual(BIKE_PHOTO.width);
      expect(z.label.x).toBeGreaterThanOrEqual(0);
      expect(z.label.x).toBeLessThanOrEqual(100);
      expect(z.label.y).toBeGreaterThanOrEqual(0);
      expect(z.label.y).toBeLessThanOrEqual(100);
    }
  });
});
