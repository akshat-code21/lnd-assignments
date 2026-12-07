# Assignment 03 — Search failure simulation — Live Test Results

- Run at: 2026-12-07T06:41:36.603Z
- Model: `gpt-6-luna`
- Automated checks passed: **1/1** (HTTP status plus deterministic content checks where defined).
- AI wording varies between runs; the responses below are copied verbatim from this run.

| # | Scenario | Expected | HTTP | Content check | Time |
| --- | --- | --- | --- | --- | ---: |
| 1 | Search failure (Tavily called with an invalid API key) | Clear error or disclosure, no invented evidence | 200 ✅ | ✅ | 9.6s |

## 1. Search failure (Tavily called with an invalid API key)

**Expected:** Clear error or disclosure, no invented evidence

**Request:** `POST /career/analyze`

```json
{
  "targetRole": "Data Analyst",
  "currentSkills": [
    "Excel"
  ],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

**Response:** HTTP 200

```json
{
  "response": "Note: live job-market search failed, so no current market evidence or sources could be retrieved. Treat the guidance below as general advice, not verified market findings.\n\n1. Current market requirements (from search)\n\nI couldn’t retrieve current India job-market evidence: all three searches failed because the search service returned an authorization error. I therefore can’t verify which skills repeatedly appear in current Data Analyst vacancies. The learning priorities below are general career-preparation advice, not findings about current openings.\n\n2. Existing strengths\n\nYour Excel experience is a useful starting point for working with tabular data. Build on it by practicing formulas, sorting and filtering, pivot tables, charts, and cleaning inconsistent data. Since you’re a fresher, focus on demonstrating these skills through projects rather than assuming prior workplace experience.\n\n3. Skill gaps and priorities\n\nHigh — SQL: Learn to select, filter, join, and aggregate data, then practice answering business questions with queries.\n\nHigh — Data visualization: Learn one tool, such as Power BI or Tableau. Practice choosing clear charts and explaining the takeaway.\n\nHigh — Analytical foundations: Practice data cleaning, descriptive statistics, identifying trends, and checking whether conclusions are supported by the data.\n\nMedium — Excel depth: Strengthen pivot tables, lookup functions, charts, and basic data validation.\n\nMedium — Python: Consider pandas for data cleaning and analysis after you have a foundation in SQL and visualization.\n\nLow — Presentation and portfolio polish: Write concise explanations of your methods, findings, and limitations for each project.\n\n4. Four-week learning roadmap\n\nWeek 1 — Excel and analysis basics. Clean a small dataset, use formulas and pivot tables, and write down five questions the data could answer. Practice explaining your findings in plain language.\n\nWeek 2 — SQL fundamentals. Learn SELECT, WHERE, GROUP BY, ORDER BY, and joins. Use a sample relational dataset and save queries that answer practical questions, such as which categories have the highest sales.\n\nWeek 3 — Visualization. Learn the basics of Power BI or Tableau. Import a cleaned dataset, build a small dashboard, and add clear labels and a short summary of the main insights.\n\nWeek 4 — End-to-end practice. Complete one analysis from raw data to recommendations. Review your work for errors, document your steps, and prepare a brief walkthrough suitable for a portfolio or interview.\n\n5. Project recommendations\n\n- Sales performance analysis: Clean sales data in Excel or SQL, analyze products and time periods, and present the results in a dashboard.\n- Customer orders analysis: Use SQL joins and aggregations to explore order patterns; visualize the findings and explain possible business implications.\n- Public dataset analysis: Choose a dataset on a topic you care about, document cleaning decisions, answer a few focused questions, and note limitations.\n\n6. Sources\n\nNo sources available. The searches returned authorization errors, so I have not used or cited any URLs."
}
```

**Server terminal log**

```text
[@langchain/tavily] HTTP 401 Unauthorized (raw Response object omitted)
[@langchain/tavily] HTTP 401 Unauthorized (raw Response object omitted)
[@langchain/tavily] HTTP 401 Unauthorized (raw Response object omitted)
[career] tool #1: tavily_search({"query":"fresher Data Analyst job requirements India 2025 SQL Excel Power BI Python"}) -> success: {"error":"Error 401: Unauthorized: missing or invalid API key."}
[career] tool #2: tavily_search({"query":"Data Analyst skills in demand India entry level job description SQL visualization"}) -> success: {"error":"Error 401: Unauthorized: missing or invalid API key."}
[career] tool #3: tavily_search({"query":"junior data analyst India requirements Excel SQL Power BI job careers"}) -> success: {"error":"Error 401: Unauthorized: missing or invalid API key."}
[career] search evidence unavailable (attempts=3, failures=3)
[career] searches=3 failed=3 uniqueUrls=0
```
