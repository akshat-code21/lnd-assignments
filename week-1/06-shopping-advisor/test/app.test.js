import { test } from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/data.js";
import { searchProduct, filterProducts, checkStock, ramInGB } from "../src/catalog.js";
import { searchProductTool, filterProductsTool, checkStockTool } from "../src/tools.js";
import { createApp } from "../src/app.js";

const names = (r) => r.products.map((p) => p.name);

test("search_product: exact, case-insensitive, partial, unknown, ambiguous", () => {
  assert.equal(searchProduct("MacBook Air").product.priceINR, 90000);
  assert.equal(searchProduct("  macbook air ").product.name, "MacBook Air");
  assert.equal(searchProduct("vivobook").product.name, "ASUS Vivobook");
  assert.equal(searchProduct("iPhone 15").found, false);
  const amb = searchProduct("o"); // matches several names
  assert.equal(amb.ambiguous, true);
});

test("filter: inclusive maxPrice, RAM parsing, accessories without RAM", () => {
  assert.equal(ramInGB("16GB"), 16);
  assert.equal(ramInGB(undefined), null);
  const under60 = filterProducts({ category: "laptops", maxPrice: 60000 });
  assert.deepEqual(names(under60), ["Lenovo IdeaPad", "ASUS Vivobook", "Dell Inspiron"]); // Dell at exactly 60,000 included
  assert.equal(under60.products.find((p) => p.name === "Dell Inspiron").inStock, false);
  const sixteen = filterProducts({ category: "laptop", maxPrice: 60000, minRamGB: 16 });
  assert.deepEqual(names(sixteen), ["ASUS Vivobook", "Dell Inspiron"]);
  assert.equal(sixteen.inStockCount, 1);
  assert.equal(filterProducts({ category: "laptop", minRamGB: 32 }).matchCount, 0);
  assert.equal(filterProducts({ category: "accessories", minRamGB: 8 }).matchCount, 0);
  assert.equal(filterProducts({ category: "accessory" }).matchCount, 2);
  assert.equal(filterProducts({ category: "phones" }).found, false);
});

test("check_stock: zero stock is unavailable", () => {
  assert.equal(checkStock("Dell Inspiron").availability[0].available, false);
  assert.equal(checkStock("Lenovo IdeaPad").availability[0].stock, 8);
  assert.equal(checkStock("Pixel").found, false);
});

test("catalogue is not mutated", () => {
  const before = JSON.stringify(products);
  filterProducts({ category: "laptop", maxPrice: 1 });
  searchProduct("dell");
  assert.equal(JSON.stringify(products), before);
});

test("tools validate input with Zod", async () => {
  assert.equal(JSON.parse(await searchProductTool.invoke({ productName: "MacBook Air" })).product.priceINR, 90000);
  assert.equal(JSON.parse(await filterProductsTool.invoke({ category: "laptop", maxPrice: 60000, minRamGB: 16 })).matchCount, 2);
  await assert.rejects(() => filterProductsTool.invoke({ category: "laptop", maxPrice: -1 }));
  await assert.rejects(() => filterProductsTool.invoke({ category: "laptop", minRamGB: 0 }));
  await assert.rejects(() => checkStockTool.invoke({ productName: "" }));
});

test("route: 400 before agent, 200 text, 502 on failure", async () => {
  let calls = 0;
  const run = async (ask, fn) => {
    const server = createApp({ ask }).listen(0);
    await new Promise((r) => server.once("listening", r));
    try { await fn(`http://127.0.0.1:${server.address().port}/shopping/chat`); } finally { server.close(); }
  };
  const post = (url, body) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  await run(async () => { calls++; return "ok"; }, async (url) => {
    assert.equal((await post(url, { prompt: " " })).status, 400);
    assert.equal(calls, 0);
    assert.deepEqual(await (await post(url, { prompt: "hi" })).json(), { response: "ok" });
  });
  await run(async () => { throw new Error("x"); }, async (url) => assert.equal((await post(url, { prompt: "hi" })).status, 502));
});
