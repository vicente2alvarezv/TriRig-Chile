import { describe, expect, it } from "vitest";
import { whatsappUrl } from "@/lib/contact";
import { addLine, lineKey, listCount, MAX_QTY, priceLabel, quoteText, setQty, type ListLine } from "@/lib/domain/money";

describe("lista para cotizar", () => {
  const beta: ListLine = { slug: "beta-system", option: "Saddle Clamp", qty: 1 };

  it("junta el mismo producto y versión en una línea", () => {
    const lines = addLine(addLine([], beta), beta);
    expect(lines).toHaveLength(1);
    expect(lines[0].qty).toBe(2);
  });

  it("separa versiones distintas del mismo producto", () => {
    const lines = addLine(addLine([], beta), { ...beta, option: "Direct Mount" });
    expect(lines).toHaveLength(2);
    expect(listCount(lines)).toBe(2);
  });

  it("no pasa del máximo por línea", () => {
    let lines: ListLine[] = [];
    for (let i = 0; i < 20; i++) lines = addLine(lines, beta);
    expect(lines[0].qty).toBe(MAX_QTY);
    expect(setQty(lines, lineKey(beta), 50)[0].qty).toBe(MAX_QTY);
  });

  it("quita la línea al bajar a cero", () => {
    expect(setQty([beta], lineKey(beta), 0)).toEqual([]);
  });

  it("arma el texto de cotización y omite productos que ya no existen", () => {
    const names: Record<string, string> = { "beta-system": "Beta System", "kappa-cage": "Kappa Carbon Cage" };
    const text = quoteText([{ ...beta, qty: 2 }, { slug: "kappa-cage", option: null, qty: 1 }, { slug: "borrado", option: null, qty: 1 }], (s) => names[s]);
    expect(text).toBe("Hola TriRig Chile, quiero cotizar:\n• 2 × Beta System (Saddle Clamp)\n• 1 × Kappa Carbon Cage");
  });

  it("abre WhatsApp del dueño con la cotización ya escrita", () => {
    const text = "Hola TriRig Chile, quiero cotizar:\n• 2 × Beta System (Saddle Clamp)";
    const url = new URL(whatsappUrl(text));
    expect(url.origin + url.pathname).toBe("https://wa.me/56988186974");
    expect(url.searchParams.get("text")).toBe(text);
    expect(whatsappUrl()).toBe("https://wa.me/56988186974");
  });

  it("dice 'por confirmar' en vez de inventar un precio", () => {
    expect(priceLabel(undefined)).toBe("Precio por confirmar");
    expect(priceLabel(129990).replace(/\s/g, "")).toBe("$129.990");
  });
});
