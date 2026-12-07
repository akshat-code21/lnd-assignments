// Deterministic store logic: lookups and filters run in JavaScript, never in the LLM.
import { products as defaultProducts, CURRENCY } from "./data.js";

const normalize = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const CATEGORY_ALIASES = {
  laptop: "laptop", laptops: "laptop", notebook: "laptop", notebooks: "laptop",
  accessory: "accessories", accessories: "accessories", peripheral: "accessories", peripherals: "accessories",
};

/** "16GB" -> 16. Returns null when the product has no RAM field (e.g. accessories). */
export function ramInGB(ram) {
  if (typeof ram !== "string") return null;
  const match = ram.match(/(\d+(?:\.\d+)?)\s*gb/i);
  return match ? Number(match[1]) : null;
}

function present(p) {
  return {
    name: p.name,
    category: p.category,
    priceINR: p.price,
    ...(p.ram ? { ram: p.ram } : {}),
    stock: p.stock,
    inStock: p.stock > 0,
  };
}

/** Exact (normalised) name match first; otherwise products whose name contains every query word. */
export function findProducts(productName, products = defaultProducts) {
  const query = normalize(productName);
  if (!query) return [];
  const exact = products.filter((p) => normalize(p.name) === query);
  if (exact.length) return exact;
  const words = query.split(" ");
  return products.filter((p) => {
    const name = normalize(p.name);
    return words.every((w) => name.includes(w));
  });
}

export function searchProduct(productName, products = defaultProducts) {
  const matches = findProducts(productName, products);
  if (matches.length === 0) {
    return { found: false, query: productName, message: `"${productName}" is not in the store catalogue.`, catalogue: products.map((p) => p.name) };
  }
  if (matches.length > 1) {
    return { found: true, ambiguous: true, currency: CURRENCY, message: "Several store products match; ask the user which one they mean.", products: matches.map(present) };
  }
  return { found: true, currency: CURRENCY, product: present(matches[0]) };
}

export function checkStock(productName, products = defaultProducts) {
  const matches = findProducts(productName, products);
  if (matches.length === 0) return { found: false, query: productName, message: `"${productName}" is not in the store catalogue.` };
  return {
    found: true,
    ...(matches.length > 1 ? { ambiguous: true } : {}),
    availability: matches.map((p) => ({
      name: p.name,
      stock: p.stock,
      available: p.stock > 0,
      status: p.stock > 0 ? `In stock (${p.stock} units)` : "Out of stock",
    })),
  };
}

/** Category + inclusive maxPrice + minimum RAM. Returns out-of-stock items too, flagged. */
export function filterProducts({ category, maxPrice, minRamGB } = {}, products = defaultProducts) {
  const wanted = CATEGORY_ALIASES[normalize(category)] ?? normalize(category);
  const known = [...new Set(products.map((p) => p.category))];
  if (!known.includes(wanted)) {
    return { found: false, category: wanted, message: `No "${wanted}" category in the store.`, categories: known };
  }
  const matches = products.filter((p) => {
    if (p.category !== wanted) return false;
    if (maxPrice !== undefined && p.price > maxPrice) return false; // inclusive budget
    if (minRamGB !== undefined) {
      const ram = ramInGB(p.ram);
      if (ram === null || ram < minRamGB) return false; // products without RAM can't satisfy a RAM filter
    }
    return true;
  });
  const shown = matches.map(present).sort((a, b) => a.priceINR - b.priceINR);
  return {
    found: true,
    currency: CURRENCY,
    filters: { category: wanted, ...(maxPrice !== undefined ? { maxPriceINR: maxPrice } : {}), ...(minRamGB !== undefined ? { minRamGB } : {}) },
    matchCount: shown.length,
    inStockCount: shown.filter((p) => p.inStock).length,
    products: shown,
    note: "Products with inStock=false cannot be purchased right now.",
  };
}
