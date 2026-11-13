const clp = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });

/** CLP has no decimals: amounts are whole pesos. */
export const formatCLP = (amount: number) => clp.format(Math.round(amount));

/** Price label: real CLP when the distributor confirmed it, otherwise said plainly. */
export const priceLabel = (price?: number) => (price === undefined ? "Precio por confirmar" : formatCLP(price));

export interface ListLine {
  slug: string;
  /** Chosen variant (mount, colour, width…); null when the product has none. */
  option: string | null;
  qty: number;
}

export const lineKey = (l: Pick<ListLine, "slug" | "option">) => `${l.slug}::${l.option ?? ""}`;

export const MAX_QTY = 9;

/** Adds a line, merging with an existing one of the same product and variant. */
export function addLine(lines: ListLine[], add: ListLine): ListLine[] {
  const key = lineKey(add);
  const qty = Math.min(MAX_QTY, Math.max(1, add.qty));
  if (!lines.some((l) => lineKey(l) === key)) return [...lines, { ...add, qty }];
  return lines.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + add.qty) } : l));
}

export function setQty(lines: ListLine[], key: string, qty: number): ListLine[] {
  if (qty <= 0) return lines.filter((l) => lineKey(l) !== key);
  return lines.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l));
}

export const listCount = (lines: ListLine[]) => lines.reduce((n, l) => n + l.qty, 0);

/** Plain-text quote request to paste in WhatsApp, Instagram or an email. */
export function quoteText(lines: ListLine[], nameOf: (slug: string) => string | undefined): string {
  const rows = lines
    .map((l) => {
      const name = nameOf(l.slug);
      return name ? `• ${l.qty} × ${name}${l.option ? ` (${l.option})` : ""}` : null;
    })
    .filter(Boolean);
  return ["Hola TriRig Chile, quiero cotizar:", ...rows].join("\n");
}
