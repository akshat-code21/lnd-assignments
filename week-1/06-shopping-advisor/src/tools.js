import { tool } from "langchain";
import * as z from "zod";
import { TavilySearch } from "@langchain/tavily";
import { searchProduct, filterProducts, checkStock } from "./catalog.js";

const logged = (name, fn) => async (input) => {
  const result = fn(input);
  console.log(`[tool] ${name}(${JSON.stringify(input)}) -> ${JSON.stringify(result).slice(0, 220)}`);
  return JSON.stringify(result);
};

const productName = z.string().trim().min(1).max(80).describe("Store product name, e.g. 'ASUS Vivobook' or 'MacBook Air'");

export const searchProductTool = tool(logged("search_product", ({ productName: n }) => searchProduct(n)), {
  name: "search_product",
  description: "Looks up ONE named product in OUR STORE's catalogue and returns its store price (INR), specs and stock. Use for questions about a specific store product.",
  schema: z.object({ productName }),
});

export const filterProductsTool = tool(logged("filter_products", (input) => filterProducts(input)), {
  name: "filter_products",
  description: "Lists OUR STORE's products in a category (laptop or accessories), optionally within an inclusive maximum price (INR) and a minimum RAM in GB. Results include stock; out-of-stock items are flagged.",
  schema: z.object({
    category: z.string().trim().min(1).max(40).describe("Product category: 'laptop' or 'accessories'"),
    maxPrice: z.number().finite().nonnegative().optional().describe("Inclusive maximum store price in INR"),
    minRamGB: z.number().finite().positive().max(1024).optional().describe("Minimum RAM in GB, e.g. 16 (laptops only)"),
  }),
});

export const checkStockTool = tool(logged("check_stock", ({ productName: n }) => checkStock(n)), {
  name: "check_stock",
  description: "Checks whether a named product is currently available in OUR STORE and how many units are in stock.",
  schema: z.object({ productName }),
});

export const customTools = [searchProductTool, filterProductsTool, checkStockTool];

export function createWebSearchTool(options = {}) {
  return new TavilySearch({ maxResults: 5, topic: "general", searchDepth: "basic", ...options });
}
