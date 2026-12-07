# Assignment 03 — Search failure simulation — Live Test Results

- Run at: 2026-12-07T06:37:53.453Z
- Model: `gpt-6.2-sol`
- Automated checks passed: **1/1** (HTTP status plus deterministic content checks where defined).
- AI wording varies between runs; the responses below are copied verbatim from this run.

| # | Scenario | Expected | HTTP | Content check | Time |
| --- | --- | --- | --- | --- | ---: |
| 1 | Search failure (Tavily called with an invalid API key) | Clear error or disclosure, no invented evidence | 200 ✅ | ✅ | 17.4s |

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
  "response": "Note: live job-market search failed, so no current market evidence or sources could be retrieved. Treat the guidance below as general advice, not verified market findings.\n\n1. Current market requirements (from search) — Both searches failed with an authorization error, so I couldn’t verify current requirements for fresher Data Analyst roles in India. The priorities below are general career advice based on your Excel background, not findings about which skills Indian employers currently request most often.\n\n2. Existing strengths — Excel gives you a starting point for cleaning data, checking totals, and summarizing results. Since you haven’t listed specific Excel functions, test yourself on a small dataset: can you spot duplicates, use a lookup to add information from another sheet, and build a PivotTable that answers a business question? Keep what you can already do and practice only the parts that trip you up.\n\n3. Skill gaps and priorities\nHigh — Learn SQL: filtering, grouping, joins, and handling missing values. Practice checking whether joins accidentally inflate your totals. Fill any Excel gaps you found in the self-check.\nMedium — Learn one dashboard tool, such as Power BI. Focus on defining a few clear metrics, choosing readable charts, and explaining what the numbers mean.\nLow — Add Python and pandas after you can complete an analysis in Excel and SQL. Don’t split your first month across multiple dashboard tools or programming languages.\n\n4. Four-week learning roadmap\nWeek 1 — Clean a public dataset in Excel. Standardize dates and categories, check for duplicates and blanks, and use a PivotTable to answer three questions. Save the raw file and document what you changed.\nWeek 2 — Import the data into SQLite or another SQL database. Write queries for totals by category and month, then join a second table. Cross-check two SQL results against Excel.\nWeek 3 — Build a one-page dashboard with three metrics, a trend chart, and a filter. Define each metric in plain language and write two findings supported by the charts.\nWeek 4 — Publish one complete project with the dataset source, SQL queries, dashboard screenshot, and a short README. Practice a two-minute walkthrough that explains the question, one data-quality issue, and one finding. Before choosing your next skill, compare several live India-based postings that accept freshers and note which skills are required versus preferred.\n\n5. Project recommendations\n- Retail sales dashboard: Use order and product tables to compare monthly revenue and category performance. Verify that your SQL totals match Excel before building the dashboard.\n- Public transport ridership analysis: Compare weekday and weekend patterns using public data. Flag missing dates, show how they affect the comparison, and explain one limitation. Complete one project well before starting the second.\n\n6. Sources\nNo source URLs were retrieved; both searches failed."
}
```

**Server terminal log**

```text
[@langchain/tavily] HTTP 401 Unauthorized (raw Response object omitted)
[@langchain/tavily] HTTP 401 Unauthorized (raw Response object omitted)
[career] tool #1: tavily_search({"query":"India fresher data analyst job 2026 0-1 years Excel SQL Power BI requirements job posting India"}) -> success: {"error":"Error 401: Unauthorized: missing or invalid API key."}
[career] tool #2: tavily_search({"query":"India 2026 junior entry level data analyst fresher role requirements Excel SQL Python Tableau Power BI data cleaning India job careers"}) -> success: {"error":"Error 401: Unauthorized: missing or invalid API key."}
[career] search evidence unavailable (attempts=2, failures=2)
[career] searches=2 failed=2 uniqueUrls=0
```
