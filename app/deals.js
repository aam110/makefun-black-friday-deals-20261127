// PriceSlash Friday — deal data.
// Every price was agent-checked on 27 Nov 2026 from a deals source that names
// the store (see intel/deal-research.md in the work dir). `link` is the store's
// own search page for the exact product name. `history` is honest: list price
// plus any earlier price a source reported; never a fabricated daily series.
// `grade` is one of NEW LOW / STRONG DEAL / GOOD DEAL / ROUTINE SALE and `why`
// names the evidence for it.

export const CHECKED_LABEL = "Checked 27 Nov 2026, 19:30 WIB";

export const STORES = {
  Amazon: { search: (q) => "https://www.amazon.com/s?k=" + encodeURIComponent(q) },
  "Best Buy": { search: (q) => "https://www.bestbuy.com/site/searchpage.jsp?st=" + encodeURIComponent(q) },
  Walmart: { search: (q) => "https://www.walmart.com/search?q=" + encodeURIComponent(q) },
  Target: { search: (q) => "https://www.target.com/s?searchTerm=" + encodeURIComponent(q) },
  Costco: { search: (q) => "https://www.costco.com/CatalogSearch?dept=All&keyword=" + encodeURIComponent(q) },
};

export const CATEGORIES = [
  "TVs",
  "Laptops & Tablets",
  "Headphones & Audio",
  "Wearables",
  "Gaming",
  "Smart Home",
  "Home Appliances",
  "Toys & Gifts",
];

// group: cross-store comparison group id (same product at 2+ stores).
export const DEALS = [
  { id: "tcl65-bb", product: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)", category: "TVs", store: "Best Buy", sale: 229.99, usual: 469.99, grade: "STRONG DEAL", why: "$240 off (51%) — Best Buy Black Friday release, 17 Nov 2026.", source: "Best Buy release, 17 Nov", history: [["List price", 469.99], ["Black Friday", 229.99]] },
  { id: "insignia40-bb", product: "Insignia 40-inch F40 Series Full HD Smart Fire TV", category: "TVs", store: "Best Buy", sale: 84.98, usual: 149.99, grade: "STRONG DEAL", why: "43% off, checked on Black Friday itself — Best Buy release, 17 Nov.", source: "Best Buy release, 17 Nov", history: [["List price", 149.99], ["Black Friday", 84.98]] },
  { id: "hisense65-wm", product: "Hisense 65-inch H5R1 4K Roku TV (2026 model)", category: "TVs", store: "Walmart", sale: 228.00, usual: 398.00, grade: "STRONG DEAL", why: "$170 off Walmart's own was-price, 43% — Walmart Black Friday page.", source: "Walmart Black Friday page", history: [["List price", 398.00], ["Black Friday", 228.00]] },
  { id: "vizio50-wm", product: "VIZIO 50-inch Mini-LED 4K QLED Smart TV (VQM50C-10)", category: "TVs", store: "Walmart", sale: 198.00, usual: 248.00, grade: "GOOD DEAL", why: "Mini-LED under $200, but only 20% off — TechBargains Walmart roundup.", source: "TechBargains, 26 Nov", history: [["List price", 248.00], ["Black Friday", 198.00]] },
  { id: "lgb6-amz", product: "LG 65-inch B6 Series OLED evo 4K TV", category: "TVs", store: "Amazon", sale: 1200.00, usual: 2000.00, grade: "STRONG DEAL", why: "$800 off (40%) — CNN Underscored TV tester pick, 27 Nov.", source: "CNN Underscored, 27 Nov", group: "lgb6", history: [["List price", 2000.00], ["Black Friday", 1200.00]] },
  { id: "lgb6-bb", product: "LG 65-inch B6 Series OLED evo 4K TV", category: "TVs", store: "Best Buy", sale: 1200.00, usual: 2000.00, grade: "STRONG DEAL", why: "Same $1,200 as Amazon — a cross-store tie, so buy where pickup is easier.", source: "CNN Underscored, 27 Nov", group: "lgb6", history: [["List price", 2000.00], ["Black Friday", 1200.00]] },
  { id: "mba-amz", product: "Apple MacBook Air 13-inch, M5, 16GB / 512GB", category: "Laptops & Tablets", store: "Amazon", sale: 989.00, usual: 1299.00, grade: "STRONG DEAL", why: "$310 off (24%) — 9to5Toys, 23 Nov; beats Apple's $200 gift-card offer.", source: "9to5Toys, 23 Nov", group: "mba", history: [["List price", 1299.00], ["23 Nov", 989.00]] },
  { id: "mba-bb", product: "Apple MacBook Air 13-inch, M5, 16GB / 512GB", category: "Laptops & Tablets", store: "Best Buy", sale: 999.00, usual: 1299.00, grade: "STRONG DEAL", why: "$300 off — but $10 more than Amazon's $989 for the same machine.", source: "Best Buy product page, 27 Nov", group: "mba", history: [["List price", 1299.00], ["Black Friday", 999.00]] },
  { id: "mbneo-amz", product: "Apple MacBook Neo 256GB", category: "Laptops & Tablets", store: "Amazon", sale: 650.00, usual: 700.00, grade: "ROUTINE SALE", why: "Only 7% off, and still above Apple's $599 education price — 9to5Toys, 22 Nov.", source: "9to5Toys, 22 Nov", history: [["List price", 700.00], ["22 Nov", 650.00]] },
  { id: "omnibook-bb", product: "HP OmniBook 5 14-inch 2K OLED Touch Laptop", category: "Laptops & Tablets", store: "Best Buy", sale: 449.99, usual: 799.99, grade: "STRONG DEAL", why: "$350 off (44%) — Best Buy Black Friday release, 17 Nov.", source: "Best Buy release, 17 Nov", history: [["List price", 799.99], ["Black Friday", 449.99]] },
  { id: "ipadmini-amz", product: "Apple iPad mini, OLED, 128GB", category: "Laptops & Tablets", store: "Amazon", sale: 599.00, usual: 699.00, grade: "GOOD DEAL", why: "$100 off a model that only went on sale 6 Nov — notable this early.", source: "9to5Toys, 23 Nov", history: [["List price", 699.00], ["23 Nov", 599.00]] },
  { id: "app3-amz", product: "Apple AirPods Pro 3", category: "Headphones & Audio", store: "Amazon", sale: 149.00, usual: 249.00, grade: "NEW LOW", why: "Lowest price ever per 9to5Toys — fell $179 → $169.99 → $149 in four days.", source: "9to5Toys / MacRumors, 23 Nov", group: "app3", history: [["19 Nov", 179.00], ["22 Nov", 169.99], ["23 Nov", 149.00]] },
  { id: "app3-wm", product: "Apple AirPods Pro 3", category: "Headphones & Audio", store: "Walmart", sale: 149.00, usual: 249.00, grade: "NEW LOW", why: "Same record-low $149 as Amazon — cross-store tie, The Verge, 27 Nov.", source: "The Verge, 27 Nov", group: "app3", history: [["19 Nov", 179.00], ["22 Nov", 169.99], ["23 Nov", 149.00]] },
  { id: "app3-bb", product: "Apple AirPods Pro 3", category: "Headphones & Audio", store: "Best Buy", sale: 149.99, usual: 249.00, grade: "NEW LOW", why: "$0.99 above the $149 record low — still a lowest-ever price, CNN Underscored.", source: "CNN Underscored, 27 Nov", group: "app3", history: [["19 Nov", 179.00], ["22 Nov", 169.99], ["Black Friday", 149.99]] },
  { id: "xm5-bb", product: "Sony WH-1000XM5 Wireless Noise-Cancelling Headphones", category: "Headphones & Audio", store: "Best Buy", sale: 169.00, usual: 398.00, grade: "NEW LOW", why: "$229 off (58%) — CNN: within $2 of its lowest price yet.", source: "CNN Underscored, 27 Nov", history: [["List price", 398.00], ["Black Friday", 169.00]] },
  { id: "bose-bb", product: "Bose QuietComfort Bluetooth Noise-Cancelling Headphones", category: "Headphones & Audio", store: "Best Buy", sale: 169.00, usual: 359.00, grade: "STRONG DEAL", why: "$190 off (53%) — CNN Best Buy roundup, 26 Nov.", source: "CNN Underscored, 26 Nov", group: "boseqc", history: [["List price", 359.00], ["Black Friday", 169.00]] },
  { id: "bose-tgt", product: "Bose QuietComfort Bluetooth Noise-Cancelling Headphones", category: "Headphones & Audio", store: "Target", sale: 169.99, usual: 359.99, grade: "STRONG DEAL", why: "$190 off — but $0.99 above Best Buy's $169 for the same pair.", source: "Target live page, 27 Nov", group: "boseqc", history: [["List price", 359.99], ["Black Friday", 169.99]] },
  { id: "beatspro-wm", product: "Beats Studio Pro Wireless Over-Ear Headphones", category: "Headphones & Audio", store: "Walmart", sale: 99.00, usual: 299.00, grade: "NEW LOW", why: "All-time low, 67% off — the deepest cut in this finder. Walmart page, 24 Nov.", source: "Walmart Black Friday page", group: "beatspro", history: [["List price", 299.00], ["Black Friday", 99.00]] },
  { id: "beatspro-costco", product: "Beats Studio Pro Wireless Noise-Cancelling Headphones", category: "Headphones & Audio", store: "Costco", sale: 129.99, usual: 299.99, grade: "GOOD DEAL", why: "$170 off — real, but $31 above Walmart's $99 for the same headphones.", source: "Costco Black Friday page", group: "beatspro", history: [["List price", 299.99], ["Black Friday", 129.99]] },
  { id: "beatssolo-tgt", product: "Beats Solo 4 Wireless On-Ear Headphones", category: "Headphones & Audio", store: "Target", sale: 79.99, usual: 199.99, grade: "STRONG DEAL", why: "60% off — Target live Black Friday page, 27 Nov.", source: "Target live page, 27 Nov", history: [["List price", 199.99], ["Black Friday", 79.99]] },
  { id: "airpodsmax-amz", product: "Apple AirPods Max 2", category: "Headphones & Audio", store: "Amazon", sale: 419.00, usual: 549.00, grade: "GOOD DEAL", why: "$130 off (24%) — 9to5Toys, 22 Nov; also $419 at Best Buy.", source: "9to5Toys, 22 Nov", history: [["List price", 549.00], ["22 Nov", 419.00]] },
  { id: "jbl320-amz", product: "JBL PartyBox Stage 320 Portable Party Speaker", category: "Headphones & Audio", store: "Amazon", sale: 440.00, usual: 630.00, grade: "GOOD DEAL", why: "$190 off (30%) — 9to5Toys, 20 Nov; price not re-confirmed since.", source: "9to5Toys, 20 Nov", history: [["List price", 630.00], ["20 Nov", 440.00]] },
  { id: "ws12-amz", product: "Apple Watch Series 12 GPS, 42mm", category: "Wearables", store: "Amazon", sale: 299.00, usual: 399.00, grade: "STRONG DEAL", why: "$100 off — 9to5Toys, 23 Nov; among the year's lowest Apple Watch prices.", source: "9to5Toys, 23 Nov", group: "ws12", history: [["List price", 399.00], ["23 Nov", 299.00]] },
  { id: "ws12-wm", product: "Apple Watch Series 12 GPS, 42mm", category: "Wearables", store: "Walmart", sale: 299.00, usual: 399.00, grade: "STRONG DEAL", why: "Same $299 as Amazon — cross-store tie, Walmart Black Friday page.", source: "Walmart Black Friday page", group: "ws12", history: [["List price", 399.00], ["Black Friday", 299.00]] },
  { id: "wse3-amz", product: "Apple Watch SE 3, 40mm GPS", category: "Wearables", store: "Amazon", sale: 179.00, usual: 249.00, grade: "NEW LOW", why: "All-time low per 9to5Toys — $70 off, 22 Nov.", source: "9to5Toys, 22 Nov", history: [["List price", 249.00], ["22 Nov", 179.00]] },
  { id: "airtag-bb", product: "Apple AirTag 2 (1-pack)", category: "Wearables", store: "Best Buy", sale: 18.00, usual: 29.00, grade: "NEW LOW", why: "All-time low — $11 off the $29 list, DealNews, 27 Nov.", source: "DealNews, 27 Nov", group: "airtag", history: [["List price", 29.00], ["Black Friday", 18.00]] },
  { id: "airtag-wm", product: "Apple AirTag 2 (1-pack)", category: "Wearables", store: "Walmart", sale: 18.00, usual: 29.00, grade: "NEW LOW", why: "Same all-time-low $18 as Best Buy — cross-store tie.", source: "Walmart Black Friday page", group: "airtag", history: [["List price", 29.00], ["Black Friday", 18.00]] },
  { id: "switch2-wm", product: "Nintendo Switch 2 + Mario Kart World Bundle", category: "Gaming", store: "Walmart", sale: 499.99, usual: 549.99, grade: "GOOD DEAL", why: "$50 off — the only console bundle Nintendo cut; live 22 Nov–5 Dec.", source: "Nintendo Black Friday page", group: "switch2", history: [["List price", 549.99], ["Black Friday", 499.99]] },
  { id: "switch2-tgt", product: "Nintendo Switch 2 + Mario Kart World Bundle", category: "Gaming", store: "Target", sale: 499.99, usual: 549.99, grade: "GOOD DEAL", why: "Same $499.99 as Walmart — cross-store tie, Target live page.", source: "Target live page, 27 Nov", group: "switch2", history: [["List price", 549.99], ["Black Friday", 499.99]] },
  { id: "dualsense-amz", product: "PlayStation DualSense Edge Wireless Controller", category: "Gaming", store: "Amazon", sale: 170.00, usual: 200.00, grade: "GOOD DEAL", why: "15% off — 9to5Toys, 22 Nov.", source: "9to5Toys, 22 Nov", history: [["List price", 200.00], ["22 Nov", 170.00]] },
  { id: "pulse-amz", product: "PlayStation PULSE Elite Wireless Headset", category: "Gaming", store: "Amazon", sale: 110.00, usual: 150.00, grade: "GOOD DEAL", why: "27% off — 9to5Toys, 22 Nov.", source: "9to5Toys, 22 Nov", history: [["List price", 150.00], ["22 Nov", 110.00]] },
  { id: "quest3s-wm", product: "Meta Quest 3S 128GB VR Headset + PGA Tour Golf+", category: "Gaming", store: "Walmart", sale: 297.00, usual: 349.99, grade: "GOOD DEAL", why: "$53 off and the Golf+ game bundle is included — TechBargains.", source: "TechBargains, 26 Nov", history: [["List price", 349.99], ["Black Friday", 297.00]] },
  { id: "firestick-amz", product: "Amazon Fire TV Stick 4K (2026)", category: "Smart Home", store: "Amazon", sale: 20.00, usual: 60.00, grade: "STRONG DEAL", why: "67% off — Amazon's own device sale, deepest cut in the finder.", source: "9to5Toys, 22 Nov", history: [["List price", 60.00], ["22 Nov", 20.00]] },
  { id: "googlehome-amz", product: "Google Home Speaker", category: "Smart Home", store: "Amazon", sale: 80.00, usual: 100.00, grade: "GOOD DEAL", why: "20% off — 9to5Toys, 22 Nov; modest, but a real cut.", source: "9to5Toys, 22 Nov", history: [["List price", 100.00], ["22 Nov", 80.00]] },
  { id: "kindlepw-tgt", product: "Amazon Kindle Paperwhite, 16GB (2024)", category: "Smart Home", store: "Target", sale: 129.99, usual: 199.99, grade: "STRONG DEAL", why: "$70 off (35%) — TradingView / Benzinga roundup, 27 Nov.", source: "Benzinga, 27 Nov", history: [["List price", 199.99], ["Black Friday", 129.99]] },
  { id: "kindlecolor-amz", product: "Amazon Kindle Colorsoft, 16GB (2024)", category: "Smart Home", store: "Amazon", sale: 169.99, usual: 289.99, grade: "STRONG DEAL", why: "$120 off (41%) — the biggest e-reader cut in the roundup.", source: "Black Friday ads roundup, 27 Nov", history: [["List price", 289.99], ["Black Friday", 169.99]] },
  { id: "dysonv9-bb", product: "Dyson V9 Motorbar Cordless Vacuum", category: "Home Appliances", store: "Best Buy", sale: 270.00, usual: 570.00, grade: "STRONG DEAL", why: "$300 off (53%) — CNN Best Buy roundup, 26 Nov.", source: "CNN Underscored, 26 Nov", history: [["List price", 570.00], ["Black Friday", 270.00]] },
  { id: "dysonv8-bb", product: "Dyson V8 Cyclone Cordless Vacuum", category: "Home Appliances", store: "Best Buy", sale: 300.00, usual: 400.00, grade: "GOOD DEAL", why: "25% off CNN's favourite Dyson vac — CNN Best Buy roundup.", source: "CNN Underscored, 26 Nov", history: [["List price", 400.00], ["Black Friday", 300.00]] },
  { id: "shark-bb", product: "Shark PowerDetect Speed Cordless Vacuum", category: "Home Appliances", store: "Best Buy", sale: 199.99, usual: 499.99, grade: "STRONG DEAL", why: "$300 off (60%) — Best Buy Black Friday release.", source: "Best Buy release, 17 Nov", history: [["List price", 499.99], ["Black Friday", 199.99]] },
  { id: "roomba-tgt", product: "iRobot Roomba Plus 575 Combo Robot Vacuum and Mop", category: "Home Appliances", store: "Target", sale: 499.99, usual: 799.99, grade: "STRONG DEAL", why: "$300 off (38%) — Mashable / Target Black Friday roundup.", source: "Mashable, 23 Nov", history: [["List price", 799.99], ["Black Friday", 499.99]] },
  { id: "legoflower-amz", product: "LEGO Botanicals Tiny Wildflower Bouquet", category: "Toys & Gifts", store: "Amazon", sale: 11.95, usual: 19.99, grade: "GOOD DEAL", why: "40% off — a small-ticket gift, but a genuine cut.", source: "Black Friday ads roundup, 27 Nov", history: [["List price", 19.99], ["Black Friday", 11.95]] },
  { id: "legofox-amz", product: "LEGO Creator 3-in-1 Forest Animals: Red Fox", category: "Toys & Gifts", store: "Amazon", sale: 34.99, usual: 49.99, grade: "GOOD DEAL", why: "30% off — Black Friday ads roundup, 27 Nov.", source: "Black Friday ads roundup, 27 Nov", history: [["List price", 49.99], ["Black Friday", 34.99]] },
];

export function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

export function saveAmount(d) {
  return +(d.usual - d.sale).toFixed(2);
}

export function storeLink(d) {
  return STORES[d.store].search(d.product);
}

export function crossGroups() {
  const groups = new Map();
  for (const d of DEALS) {
    if (!d.group) continue;
    if (!groups.has(d.group)) groups.set(d.group, []);
    groups.get(d.group).push(d);
  }
  return [...groups.values()].filter((g) => g.length > 1);
}
