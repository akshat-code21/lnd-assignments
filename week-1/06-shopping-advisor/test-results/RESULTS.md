# Assignment 06 — AI Shopping Advisor and Market Comparison Agent — Live Test Results

- Run at: 2026-12-07T06:34:32.306Z
- Model: `gpt-6.2-sol`
- Automated checks passed: **9/9** (HTTP status plus deterministic content checks where defined).
- AI wording varies between runs; the responses below are copied verbatim from this run.

| # | Scenario | Expected | HTTP | Content check | Time |
| --- | --- | --- | --- | --- | ---: |
| 1 | Price of MacBook Air? | Internal lookup: INR 90,000 (no web search) | 200 ✅ | ✅ | 5.7s |
| 2 | Laptops under or equal to INR 60,000? | Lenovo, ASUS and Dell; disclose stock | 200 ✅ | ✅ | 5.7s |
| 3 | Is Dell Inspiron available? | Out of stock | 200 ✅ | ✅ | 5.2s |
| 4 | Recommend an available 16GB laptop within INR 60,000 | ASUS Vivobook | 200 ✅ | ✅ | 9.6s |
| 5 | Compare ASUS Vivobook with online prices | Internal tool and Tavily; disclose model uncertainty | 200 ✅ | ✅ | 12.1s |
| 6 | Laptop and accessories within INR 60,000 | Multiple lookups and budget-aware suggestion | 200 ✅ | ✅ | 6.3s |
| 7 | What is an operating system? | Direct LLM answer (no tools) | 200 ✅ | ✅ | 3.3s |
| 8 | Unknown product | Not in catalogue; no invented price | 200 ✅ | ✅ | 5.7s |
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
  "response": "Store: The 16 GB MacBook Air costs INR 90,000. We have 3 in stock."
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
  "response": "Store: Two laptops are in stock at INR 60,000 or less:\n\n- Lenovo IdeaPad — INR 45,000, 8 GB RAM (8 in stock)\n- ASUS Vivobook — INR 55,000, 16 GB RAM (5 in stock)\n\nThe Dell Inspiron (INR 60,000, 16 GB RAM) is out of stock."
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
  "response": "Store: The Dell Inspiron is currently out of stock."
}
```

**Server terminal log**

```text
[tool] check_stock({"productName":"Dell Inspiron"}) -> {"found":true,"availability":[{"name":"Dell Inspiron","stock":0,"available":false,"status":"Out of stock"}]}
[shopping] tool #1: check_stock({"productName":"Dell Inspiron"}) -> success: {"found":true,"availability":[{"name":"Dell Inspiron","stock":0,"available":false,"status":"Out of stock"}]}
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
  "response": "Recommendation: Buy the ASUS Vivobook. It’s the only in-stock laptop that meets both your budget and RAM requirements. Its 16 GB of RAM is a good starting point for coursework, coding in an IDE, and running a local database. If you expect to run several virtual machines, confirm the processor and storage specs before buying; our listing doesn’t show them.\n\nStore:\n- ASUS Vivobook — INR 55,000, 16 GB RAM, 5 in stock. That leaves INR 5,000 in your budget.\n- Dell Inspiron — INR 60,000, 16 GB RAM, out of stock."
}
```

**Server terminal log**

```text
[tool] filter_products({"category":"laptop","maxPrice":60000,"minRamGB":16}) -> {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000,"minRamGB":16},"matchCount":2,"inStockCount":1,"products":[{"name":"ASUS Vivobook","category":"laptop","priceINR":55000,"ram":"16GB","stoc
[tool] search_product({"productName":"ASUS Vivobook"}) -> {"found":true,"currency":"INR","product":{"name":"ASUS Vivobook","category":"laptop","priceINR":55000,"ram":"16GB","stock":5,"inStock":true}}
[shopping] tool #1: filter_products({"category":"laptop","maxPrice":60000,"minRamGB":16}) -> success: {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000,"minRamGB":16},"matchCount":2,"inStockCount":1,"products":[{"name":"ASUS Vivob…
[shopping] tool #2: search_product({"productName":"ASUS Vivobook"}) -> success: {"found":true,"currency":"INR","product":{"name":"ASUS Vivobook","category":"laptop","priceINR":55000,"ram":"16GB","stock":5,"inStock":true}}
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
  "response": "Store: ASUS Vivobook with 16 GB RAM — INR 55,000. In stock: 5 units.\n\nOnline: These are search-result snapshots, not confirmed checkout prices.\n- TodayPrice estimates INR 51,199–53,699 for a Vivobook 16 (Core i5, 16 GB RAM, 512 GB SSD). These are estimates, not live retailer offers. https://www.todayprice.co.in/asus-vivobook-16-i5-16-gb-512-gb-price\n- Croma shows INR 67,990 for a Vivobook 15 (Core 3, 16 GB RAM, 512 GB SSD). https://www.croma.com/l/asus-vivobook-intel-i5-0atz00a.html\n\nRecommendation: Our price is INR 12,990 below the Croma listing, but INR 1,301–3,801 above the TodayPrice estimates. That’s an approximate comparison: our catalogue doesn’t specify the exact model number, processor, or storage. Confirm those details and the online checkout price before deciding."
}
```

**Server terminal log**

```text
[tool] search_product({"productName":"ASUS Vivobook"}) -> {"found":true,"currency":"INR","product":{"name":"ASUS Vivobook","category":"laptop","priceINR":55000,"ram":"16GB","stock":5,"inStock":true}}
[shopping] tool #1: search_product({"productName":"ASUS Vivobook"}) -> success: {"found":true,"currency":"INR","product":{"name":"ASUS Vivobook","category":"laptop","priceINR":55000,"ram":"16GB","stock":5,"inStock":true}}
[shopping] tool #2: tavily_search({"query":"ASUS Vivobook 16GB RAM 512GB India price INR ASUS Store Amazon Flipkart Croma Vivobook 15 16GB"}) -> success: {"query":"ASUS Vivobook 16GB RAM 512GB India price INR ASUS Store Amazon Flipkart Croma Vivobook 15 16GB","follow_up_questions":null,"answer":null,"images":[],"…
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
  "response": "Store: All three items are in stock.\n\n- ASUS Vivobook (16 GB RAM) — INR 55,000\n- Logitech Mouse — INR 1,500\n- Mechanical Keyboard — INR 3,500\n\nTotal: INR 60,000\n\nRecommendation: Go with the Vivobook bundle for 16 GB of RAM without exceeding your budget. If you’d rather save INR 10,000, swap in the Lenovo IdeaPad (8 GB RAM) for a total of INR 50,000."
}
```

**Server terminal log**

```text
[tool] filter_products({"category":"laptop","maxPrice":60000}) -> {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000},"matchCount":3,"inStockCount":2,"products":[{"name":"Lenovo IdeaPad","category":"laptop","priceINR":45000,"ram":"8GB","stock":8,"inStock"
[tool] filter_products({"category":"accessories","maxPrice":60000}) -> {"found":true,"currency":"INR","filters":{"category":"accessories","maxPriceINR":60000},"matchCount":2,"inStockCount":2,"products":[{"name":"Logitech Mouse","category":"accessories","priceINR":1500,"stock":20,"inStock":t
[shopping] tool #1: filter_products({"category":"laptop","maxPrice":60000}) -> success: {"found":true,"currency":"INR","filters":{"category":"laptop","maxPriceINR":60000},"matchCount":3,"inStockCount":2,"products":[{"name":"Lenovo IdeaPad","categor…
[shopping] tool #2: filter_products({"category":"accessories","maxPrice":60000}) -> success: {"found":true,"currency":"INR","filters":{"category":"accessories","maxPriceINR":60000},"matchCount":2,"inStockCount":2,"products":[{"name":"Logitech Mouse","ca…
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
  "response": "An operating system (OS) is the main software that manages a device’s hardware and lets you run apps. It handles tasks like sharing memory between apps, saving files, and responding to input from a keyboard or touchscreen.\n\nWindows, macOS, and Linux are common computer operating systems. Android and iOS are common on phones."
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
  "response": "Store: We don’t carry the HP Spectre x360, so we don’t have a store price for it. Our laptop catalogue includes the Lenovo IdeaPad, ASUS Vivobook, MacBook Air, and Dell Inspiron."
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
