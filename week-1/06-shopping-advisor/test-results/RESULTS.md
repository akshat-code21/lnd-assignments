# Assignment 06 — AI Shopping Advisor and Market Comparison Agent — Live Test Results

- Run at: 2026-12-07T06:42:27.071Z
- Model: `gpt-6-luna`
- Automated checks passed: **9/9** (HTTP status plus deterministic content checks where defined).
- AI wording varies between runs; the responses below are copied verbatim from this run.

| # | Scenario | Expected | HTTP | Content check | Time |
| --- | --- | --- | --- | --- | ---: |
| 1 | Price of MacBook Air? | Internal lookup: INR 90,000 (no web search) | 200 ✅ | ✅ | 4.8s |
| 2 | Laptops under or equal to INR 60,000? | Lenovo, ASUS and Dell; disclose stock | 200 ✅ | ✅ | 4.5s |
| 3 | Is Dell Inspiron available? | Out of stock | 200 ✅ | ✅ | 4.5s |
| 4 | Recommend an available 16GB laptop within INR 60,000 | ASUS Vivobook | 200 ✅ | ✅ | 5.1s |
| 5 | Compare ASUS Vivobook with online prices | Internal tool and Tavily; disclose model uncertainty | 200 ✅ | ✅ | 9.2s |
| 6 | Laptop and accessories within INR 60,000 | Multiple lookups and budget-aware suggestion | 200 ✅ | ✅ | 8.0s |
| 7 | What is an operating system? | Direct LLM answer (no tools) | 200 ✅ | ✅ | 2.2s |
| 8 | Unknown product | Not in catalogue; no invented price | 200 ✅ | ✅ | 4.3s |
| 9 | Empty prompt | HTTP 400 | 400 ✅ | — | 0.0s |

## 1. Price of MacBook Air?

**Expected:** Internal lookup: INR 90,000 (no web search)

**Request:** `POST /shopping/chat`

```json
{
  "prompt": "What is the price of the MacBook Air?"
}
```

**Response:** HTTP 200

```json
{
  "response": "Store: The MacBook Air is INR 90,000. There are 3 in stock."
}
```

**Server terminal log**

```text
[tool] search_product({"productName":"MacBook Air"}) -> {"found":true,"currency":"INR","product":{"name":"MacBook Air","category":"laptop","priceINR":90000,"ram":"16GB","stock":3,"inStock":true}}
[shopping] tool #1: search_product({"productName":"MacBook Air"}) -> success: {"found":true,"currency":"INR","product":{"name":"MacBook Air","category":"laptop","priceINR":90000,"ram":"16GB","stock":3,"inStock":true}}
```

## 2. Laptops under or equal to INR 60,000?

**Expected:** Lenovo, ASUS and Dell; disclose stock

**Request:** `POST /shopping/chat`

```json
{
  "prompt": "Which laptops do you have under or equal to INR 60,000?"
}
```

**Response:** HTTP 200

```json
{
  "response": "Store: Laptops priced at or below INR 60,000:\n\n- Lenovo IdeaPad — INR 45,000; 8GB RAM; 8 in stock\n- ASUS Vivobook — INR 55,000; 16GB RAM; 5 in stock\n- Dell Inspiron — INR 60,000; 16GB RAM; currently out of stock"
}
```

**Server terminal log**

```text
[tool] filter_products({"category":"laptop","maxPrice":60000}) -> {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000},"matchCount":3,"inStockCount":2,"products":[{"name":"Lenovo IdeaPad","category":"laptop","priceINR":45000,"ram":"8GB","stock":8,"inStock"
[shopping] tool #1: filter_products({"category":"laptop","maxPrice":60000}) -> success: {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000},"matchCount":3,"inStockCount":2,"products":[{"name":"Lenovo IdeaPad","categor…
```

## 3. Is Dell Inspiron available?

**Expected:** Out of stock

**Request:** `POST /shopping/chat`

```json
{
  "prompt": "Is Dell Inspiron available?"
}
```

**Response:** HTTP 200

```json
{
  "response": "Store: Dell Inspiron is listed at INR 60,000 with 16GB RAM, but it’s currently out of stock."
}
```

**Server terminal log**

```text
[tool] search_product({"productName":"Dell Inspiron"}) -> {"found":true,"currency":"INR","product":{"name":"Dell Inspiron","category":"laptop","priceINR":60000,"ram":"16GB","stock":0,"inStock":false}}
[shopping] tool #1: search_product({"productName":"Dell Inspiron"}) -> success: {"found":true,"currency":"INR","product":{"name":"Dell Inspiron","category":"laptop","priceINR":60000,"ram":"16GB","stock":0,"inStock":false}}
```

## 4. Recommend an available 16GB laptop within INR 60,000

**Expected:** ASUS Vivobook

**Request:** `POST /shopping/chat`

```json
{
  "prompt": "I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?"
}
```

**Response:** HTTP 200

```json
{
  "response": "Store: The ASUS Vivobook has 16GB RAM, costs INR 55,000, and 5 units are in stock. The Dell Inspiron also meets your budget and RAM requirement at INR 60,000, but it’s out of stock.\n\nRecommendation: Buy the ASUS Vivobook. It meets your stated requirements and is available now."
}
```

**Server terminal log**

```text
[tool] filter_products({"category":"laptop","maxPrice":60000,"minRamGB":16}) -> {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000,"minRamGB":16},"matchCount":2,"inStockCount":1,"products":[{"name":"ASUS Vivobook","category":"laptop","priceINR":55000,"ram":"16GB","stoc
[shopping] tool #1: filter_products({"category":"laptop","maxPrice":60000,"minRamGB":16}) -> success: {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000,"minRamGB":16},"matchCount":2,"inStockCount":1,"products":[{"name":"ASUS Vivob…
```

## 5. Compare ASUS Vivobook with online prices

**Expected:** Internal tool and Tavily; disclose model uncertainty

**Request:** `POST /shopping/chat`

```json
{
  "prompt": "Compare your ASUS Vivobook price with online prices."
}
```

**Response:** HTTP 200

```json
{
  "response": "Store: Our ASUS Vivobook is INR 55,000 and has 16GB RAM (5 in stock). The catalogue doesn’t specify its processor or storage.\n\nOnline: ASUS India lists a Vivobook 16 with 12th-gen Core i5, 16GB RAM and 512GB SSD for INR 52,990: https://www.asus.com/in/content/eshop-everyday-laptops. Flipkart lists a Vivobook 16 with 12th-gen Core i5, 16GB RAM and 512GB SSD for INR 62,690 after offers: https://www.flipkart.com/asus-vivobook-16-intel-core-i5-12th-gen-12500h-16-gb-512-gb-ssd-windows-11-home-x1605zac-mb540ws-thin-light-laptop/p/itmb4e7991e90475. These online listings specify configurations that our catalogue doesn’t, so the comparison is approximate; online prices are snapshots and may change.\n\nRecommendation: Our INR 55,000 price sits between those two listings. Confirm the processor and storage configuration before deciding which is the closer comparison."
}
```

**Server terminal log**

```text
[tool] search_product({"productName":"ASUS Vivobook"}) -> {"found":true,"currency":"INR","product":{"name":"ASUS Vivobook","category":"laptop","priceINR":55000,"ram":"16GB","stock":5,"inStock":true}}
[shopping] tool #1: search_product({"productName":"ASUS Vivobook"}) -> success: {"found":true,"currency":"INR","product":{"name":"ASUS Vivobook","category":"laptop","priceINR":55000,"ram":"16GB","stock":5,"inStock":true}}
[shopping] tool #2: tavily_search({"query":"ASUS Vivobook 16GB price India online"}) -> success: {"query":"ASUS Vivobook 16GB price India online","follow_up_questions":null,"answer":null,"images":[],"results":[{"url":"https://www.flipkart.com/asus-vivobook-…
[shopping] web searches=1 failed=0 uniqueUrls=5
```

## 6. Laptop and accessories within INR 60,000

**Expected:** Multiple lookups and budget-aware suggestion

**Request:** `POST /shopping/chat`

```json
{
  "prompt": "I need a laptop plus a mouse and a keyboard, total budget INR 60,000. What combination do you suggest?"
}
```

**Response:** HTTP 200

```json
{
  "response": "Store: The ASUS Vivobook (16GB RAM) is INR 55,000 and in stock. The Logitech Mouse is INR 1,500 and the Mechanical Keyboard is INR 3,500; both are in stock.\n\nRecommendation: ASUS Vivobook + Logitech Mouse + Mechanical Keyboard = **INR 60,000** total.\n\nFor a lower-cost option, the Lenovo IdeaPad (8GB RAM, INR 45,000) with the same mouse and keyboard totals **INR 50,000**."
}
```

**Server terminal log**

```text
[tool] filter_products({"category":"laptop","maxPrice":60000}) -> {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000},"matchCount":3,"inStockCount":2,"products":[{"name":"Lenovo IdeaPad","category":"laptop","priceINR":45000,"ram":"8GB","stock":8,"inStock"
[tool] filter_products({"category":"accessories","maxPrice":15000}) -> {"found":true,"currency":"INR","filters":{"category":"accessories","maxPriceINR":15000},"matchCount":2,"inStockCount":2,"products":[{"name":"Logitech Mouse","category":"accessories","priceINR":1500,"stock":20,"inStock":t
[shopping] tool #1: filter_products({"category":"laptop","maxPrice":60000}) -> success: {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000},"matchCount":3,"inStockCount":2,"products":[{"name":"Lenovo IdeaPad","categor…
[shopping] tool #2: filter_products({"category":"accessories","maxPrice":15000}) -> success: {"found":true,"currency":"INR","filters":{"category":"accessories","maxPriceINR":15000},"matchCount":2,"inStockCount":2,"products":[{"name":"Logitech Mouse","ca…
```

## 7. What is an operating system?

**Expected:** Direct LLM answer (no tools)

**Request:** `POST /shopping/chat`

```json
{
  "prompt": "What is an operating system?"
}
```

**Response:** HTTP 200

```json
{
  "response": "An operating system (OS) is the software that manages a computer’s hardware and runs its applications. It provides the interface you use to interact with the device and handles tasks like managing files, memory, and connected devices. Examples include Windows, macOS, Android, and Linux."
}
```

**Server terminal log**

```text
[shopping] agent answered directly (no tool calls)
```

## 8. Unknown product

**Expected:** Not in catalogue; no invented price

**Request:** `POST /shopping/chat`

```json
{
  "prompt": "How much is the HP Spectre x360 in your store?"
}
```

**Response:** HTTP 200

```json
{
  "response": "The HP Spectre x360 isn’t in our store catalogue, so I can’t provide a store price. We currently carry Lenovo IdeaPad, ASUS Vivobook, MacBook Air, and Dell Inspiron laptops."
}
```

**Server terminal log**

```text
[tool] search_product({"productName":"HP Spectre x360"}) -> {"found":false,"query":"HP Spectre x360","message":"\"HP Spectre x360\" is not in the store catalogue.","catalogue":["Lenovo IdeaPad","ASUS Vivobook","MacBook Air","Dell Inspiron","Logitech Mouse","Mechanical Keyboard"]}
[shopping] tool #1: search_product({"productName":"HP Spectre x360"}) -> success: {"found":false,"query":"HP Spectre x360","message":"\"HP Spectre x360\" is not in the store catalogue.","catalogue":["Lenovo IdeaPad","ASUS Vivobook","MacBook A…
```

## 9. Empty prompt

**Expected:** HTTP 400

**Request:** `POST /shopping/chat`

```json
{
  "prompt": ""
}
```

**Response:** HTTP 400

```json
{
  "error": "Invalid request",
  "details": [
    "prompt must be a non-empty string."
  ]
}
```
