# Postman collection: Week 1

`week-1.postman_collection.json` contains every acceptance-test request (51) for all six assignments. Each request has a description with the expected behaviour and Postman tests that check the HTTP status and response shape.

## Taking the screenshots

1. Start all six servers (ports 3001–3006); this also prints the tool-execution logs:
   ```bash
   cd week-1
   npm run start:all
   ```
2. In Postman: **Import** → select `week-1.postman_collection.json`.
3. Open a request → **Send** → screenshot the request body and the response pane.
4. Optional: **Run collection** (Collection Runner) to see all status checks pass in one view.

Base URLs are collection variables (`baseUrl01` … `baseUrl06`), so you can change them under the collection's **Variables** tab.

Notes:
- Requests call the real OpenAI and Tavily APIs and use credits. Agent requests take 3–30 s, and the career-research requests take longest.
- AI wording differs from run to run. Reference responses from the recorded run are in each assignment's `test-results/RESULTS.md`.
- Assignment 03's "search failure" scenario needs an invalid Tavily key, so it is covered only by `npm run test:live` (`03-career-research/test-results/search-failure/RESULTS.md`).
