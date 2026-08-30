import { INDEX, PORTS } from "./whatport.js";

export function lookup(port) {
  const p = Number(port);
  if (!Number.isInteger(p) || p < 0 || p > 65535) return null;
  return INDEX.get(p) ?? null;
}

export function search(query) {
  const q = String(query).toLowerCase();
  return PORTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      String(p.port) === q
  );
}

export function category(cat) {
  return PORTS.filter((p) => p.category === cat);
}

export const CATEGORIES = [...new Set(PORTS.map((p) => p.category))].sort();
