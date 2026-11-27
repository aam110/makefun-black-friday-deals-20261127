// app.js — boot + hash routing. One job: wire the filter bar, the hero
// comparison, the grid, the compare section and the detail view together.

import { CATEGORIES, CHECKED_LABEL, DEALS, STORES, crossGroups, discountPct, saveAmount } from "./deals.js";
import { applyFilters, defaultFilters } from "./filters.js";
import { compareSection, dealCard, dealDetail, money } from "./render.js";

const filters = defaultFilters();
const grid = document.getElementById("grid");
const countEl = document.getElementById("result-count");
const view = document.getElementById("view");

function heroStats() {
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const cats = new Set(DEALS.map((d) => d.category)).size;
  const newLows = DEALS.filter((d) => d.grade === "NEW LOW").length;
  const biggest = Math.max(...DEALS.map((d) => discountPct(d)));
  return { deals: DEALS.length, stores, cats, newLows, biggest, groups: crossGroups().length };
}

function renderHeroCompare() {
  const app3 = DEALS.filter((d) => d.group === "app3");
  const el = document.getElementById("hero-compare");
  if (!el) return;
  const best = Math.min(...app3.map((d) => d.sale));
  el.innerHTML = `<p class="hero-compare-title">One product, three stores — right now</p>
    <p class="hero-compare-product">Apple AirPods Pro 3 · usual $249</p>
    <div class="hero-stores">${app3
      .map(
        (d) =>
          `<div class="hero-store${d.sale === best ? " is-best" : ""}"><span class="hero-store-name">${d.store}</span><span class="hero-store-price">${money(d.sale)}</span>${d.sale === best ? '<span class="best-tag">BEST PRICE</span>' : ""}</div>`,
      )
      .join("")}</div>
    <p class="hero-compare-note">Amazon and Walmart tie at the record-low $149. Best Buy is 99¢ more. <a href="#/compare">See all 8 cross-store matchups ↓</a></p>`;
}

function renderGrid() {
  const list = applyFilters(DEALS, filters);
  countEl.textContent = `Showing ${list.length} of ${DEALS.length} deals`;
  grid.innerHTML = list.length ? list.map(dealCard).join("") : `<p class="empty">No deals match those filters — loosen the discount or clear the search.</p>`;
}

function renderStats() {
  const s = heroStats();
  document.getElementById("stat-deals").textContent = s.deals;
  document.getElementById("stat-stores").textContent = s.stores;
  document.getElementById("stat-lows").textContent = s.newLows;
  document.getElementById("stat-biggest").textContent = s.biggest + "%";
  document.getElementById("stat-groups").textContent = s.groups;
  document.getElementById("checked-line").textContent = CHECKED_LABEL + " · prices read at the store or a deals source naming it";
}

function renderCompare() {
  document.getElementById("compare-slot").innerHTML = compareSection();
}

function route() {
  const hash = location.hash || "#/";
  const mainList = document.getElementById("main-list");
  const compareSlot = document.getElementById("compare-slot");
  if (hash.startsWith("#/deal/")) {
    const d = DEALS.find((x) => x.id === hash.slice(7));
    view.innerHTML = d ? dealDetail(d, DEALS) : `<p class="empty">That deal is gone — <a href="#/">back to all deals</a>.</p>`;
    mainList.style.display = "none";
    compareSlot.style.display = "none";
    document.getElementById("view").scrollIntoView();
    return;
  }
  view.innerHTML = "";
  mainList.style.display = "";
  compareSlot.style.display = "";
  renderGrid();
  if (hash === "#/compare") {
    document.getElementById("compare-slot").scrollIntoView();
  }
}

function bindFilters() {
  const q = document.getElementById("f-search");
  const cat = document.getElementById("f-category");
  const store = document.getElementById("f-store");
  const disc = document.getElementById("f-discount");
  const sort = document.getElementById("f-sort");
  cat.innerHTML = `<option>All</option>` + CATEGORIES.map((c) => `<option>${c}</option>`).join("");
  store.innerHTML = `<option>All</option>` + Object.keys(STORES).map((s) => `<option>${s}</option>`).join("");
  q.addEventListener("input", () => { filters.q = q.value; route(); });
  cat.addEventListener("change", () => { filters.category = cat.value; route(); });
  store.addEventListener("change", () => { filters.store = store.value; route(); });
  disc.addEventListener("change", () => { filters.minDiscount = Number(disc.value); route(); });
  sort.addEventListener("change", () => { filters.sort = sort.value; route(); });
  document.getElementById("f-reset").addEventListener("click", () => {
    Object.assign(filters, defaultFilters());
    q.value = ""; cat.value = "All"; store.value = "All"; disc.value = "0"; sort.value = "discount";
    route();
  });
}

renderStats();
renderHeroCompare();
renderCompare();
bindFilters();
window.addEventListener("hashchange", route);
route();
