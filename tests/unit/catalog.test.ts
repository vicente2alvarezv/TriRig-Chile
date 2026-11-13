import { describe, expect, it } from "vitest";
import { ZONE_ANCHOR } from "@/components/tri-bike";
import { getProduct, KIND_LABEL, PRODUCTS, type Kind } from "@/lib/catalog";
import { framePoints, TT_GEOMETRY } from "@/lib/domain/geometry";
import { ZONES } from "@/lib/zones";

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

  it("cada zona de la bici apunta a productos que existen", () => {
    for (const z of ZONES) for (const slug of z.products) expect(getProduct(slug), `${z.id} → ${slug}`).toBeDefined();
  });
});

describe("dibujo de la bici", () => {
  it("respeta el largo de vainas y deja el eje delantero a la altura del trasero", () => {
    const p = framePoints(TT_GEOMETRY);
    expect(Math.hypot(p.rearAxle.x, p.rearAxle.y)).toBeCloseTo(TT_GEOMETRY.chainstay, 5);
    expect(p.frontAxle.y).toBe(p.rearAxle.y);
    expect(p.wheelbase).toBeGreaterThan(900);
    expect(p.wheelbase).toBeLessThan(1100);
  });

  it("los puntos tocables quedan dentro del dibujo", () => {
    for (const a of Object.values(ZONE_ANCHOR)) {
      expect(a.left).toBeGreaterThan(0);
      expect(a.left).toBeLessThan(100);
      expect(a.top).toBeGreaterThan(0);
      expect(a.top).toBeLessThan(100);
    }
  });
});
