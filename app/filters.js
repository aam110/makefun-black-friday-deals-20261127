// filters.js — one job: take the deal list plus the current filter state
// and return the deals to show, in the chosen order.

import { discountPct, saveAmount } from "./deals.js";

export function defaultFilters() {
  return { q: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };
}

export function applyFilters(deals, f) {
  const q = f.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (f.category !== "All" && d.category !== f.category) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (discountPct(d) < f.minDiscount) return false;
    if (q && !(d.product.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a) || saveAmount(b) - saveAmount(a),
    saving: (a, b) => saveAmount(b) - saveAmount(a) || discountPct(b) - discountPct(a),
    priceAsc: (a, b) => a.sale - b.sale,
    priceDesc: (a, b) => b.sale - a.sale,
    newest: (a, b) => a.id.localeCompare(b.id),
  };
  return [...out].sort(by[f.sort] || by.discount);
}
