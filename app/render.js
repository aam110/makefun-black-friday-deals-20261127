// render.js — turns deal data into HTML. One job: markup for cards,
// the price-history receipt strip, the cross-store comparison tables,
// and the deal detail view. No filtering logic lives here.

import { CHECKED_LABEL, crossGroups, discountPct, saveAmount, storeLink } from "./deals.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function gradeClass(grade) {
  if (grade === "NEW LOW") return "grade-newlow";
  if (grade === "STRONG DEAL") return "grade-strong";
  if (grade === "GOOD DEAL") return "grade-good";
  return "grade-routine";
}

export function historyStrip(d) {
  const points = d.history
    .map(([label, price]) => `<span class="hist-point"><b>${money(price)}</b><i>${label}</i></span>`)
    .join('<span class="hist-arrow" aria-hidden="true">→</span>');
  return `<div class="history" title="Price history as reported by the sources named on this card — list price and the earlier prices we could verify, never a made-up series.">
    <span class="hist-title">Price trail</span>${points}</div>`;
}

export function dealCard(d) {
  const pct = discountPct(d);
  const best = d.group ? " · compare" : "";
  return `<article class="card" data-id="${d.id}">
    <div class="card-top"><span class="cat-chip">${d.category}</span><span class="store-chip">${d.store}</span></div>
    <h3 class="card-name"><a href="#/deal/${d.id}">${d.product}</a></h3>
    <div class="card-badges"><span class="grade ${gradeClass(d.grade)}">${d.grade}</span><span class="pct-badge">−${pct}%</span></div>
    <div class="price-row"><span class="sale">${money(d.sale)}</span><span class="usual"><s>${money(d.usual)}</s></span></div>
    <p class="save-line">You save ${money(saveAmount(d))} (${pct}% off)</p>
    ${historyStrip(d)}
    <p class="why"><b>Why this grade:</b> ${d.why}</p>
    <p class="meta">${CHECKED_LABEL} · Source: ${d.source}${best}</p>
    <div class="card-actions"><a class="btn-store" href="${storeLink(d)}" target="_blank" rel="noopener">View at ${d.store} ↗</a><a class="btn-detail" href="#/deal/${d.id}">Details</a></div>
  </article>`;
}

export function compareSection() {
  const groups = crossGroups();
  const tables = groups
    .map((g) => {
      const best = Math.min(...g.map((d) => d.sale));
      const rows = g
        .map(
          (d) =>
            `<tr class="${d.sale === best ? "best-row" : ""}"><td>${d.store}${d.sale === best ? ' <span class="best-tag">BEST PRICE</span>' : ""}</td><td class="num">${money(d.sale)}</td><td class="num"><s>${money(d.usual)}</s></td><td class="num">−${discountPct(d)}%</td><td class="num">${money(saveAmount(d))}</td><td><a href="${storeLink(d)}" target="_blank" rel="noopener">View ↗</a></td></tr>`,
        )
        .join("");
      const spread = Math.max(...g.map((d) => d.sale)) - best;
      const spreadNote = spread === 0 ? "both stores tie at the cheapest price" : `paying the most costs you ${money(spread)} extra`;
      return `<div class="compare-block"><h3>${g[0].product}</h3>
        <p class="compare-note">${g.length} stores · cheapest ${money(best)} · ${spreadNote}</p>
        <table class="compare-table"><thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Off</th><th>You save</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
    })
    .join("");
  return `<section class="compare" id="compare"><h2>Same product, every store</h2>
    <p class="section-sub">Eight products checked at two or more stores. The cheapest price is flagged — the gap between stores is real money.</p>${tables}</section>`;
}

export function dealDetail(d, all) {
  const pct = discountPct(d);
  const siblings = all.filter((x) => x.group && x.group === d.group && x.id !== d.id);
  const sib = siblings.length
    ? `<section class="detail-compare"><h3>Same product elsewhere</h3><ul>${siblings
        .map((x) => `<li><b>${x.store}:</b> ${money(x.sale)} (usual ${money(x.usual)}, −${discountPct(x)}%) — <a href="${storeLink(x)}" target="_blank" rel="noopener">view ↗</a></li>`)
        .join("")}</ul></section>`
    : "";
  return `<section class="detail">
    <p class="back"><a href="#/">← Back to all deals</a></p>
    <div class="detail-head"><span class="cat-chip">${d.category}</span><span class="store-chip">${d.store}</span><span class="grade ${gradeClass(d.grade)}">${d.grade}</span></div>
    <h2>${d.product}</h2>
    <div class="detail-prices"><span class="sale big">${money(d.sale)}</span><span class="usual big"><s>${money(d.usual)}</s></span><span class="pct-badge big">−${pct}%</span></div>
    <p class="save-line big">You save ${money(saveAmount(d))} — ${pct}% off the usual price.</p>
    ${historyStrip(d)}
    <p class="why big"><b>Why this grade:</b> ${d.why}</p>
    <p class="meta">${CHECKED_LABEL} · Source: ${d.source}</p>
    <p><a class="btn-store big" href="${storeLink(d)}" target="_blank" rel="noopener">View at ${d.store} ↗</a></p>
    ${sib}
  </section>`;
}
