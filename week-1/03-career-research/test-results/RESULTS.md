# Assignment 03 — AI Career Research Assistant — Live Test Results

- Run at: 2026-12-07T06:41:26.975Z
- Model: `gpt-6-luna`
- Automated checks passed: **6/6** (HTTP status plus deterministic content checks where defined).
- AI wording varies between runs; the responses below are copied verbatim from this run.

| # | Scenario | Expected | HTTP | Content check | Time |
| --- | --- | --- | --- | --- | ---: |
| 1 | Frontend role, React skills | Frontend-specific roadmap | 200 ✅ | ✅ | 16.6s |
| 2 | Backend role, Node.js skills | Backend-specific roadmap | 200 ✅ | ✅ | 15.2s |
| 3 | AI Engineer, no AI skills | Beginner-friendly plan | 200 ✅ | ✅ | 12.8s |
| 4 | Different target location (Berlin, Germany) | Location-relevant research | 200 ✅ | ✅ | 13.1s |
| 5 | Missing target role | HTTP 400 | 400 ✅ | — | 0.0s |
| 6 | currentSkills is not an array | HTTP 400 | 400 ✅ | — | 0.0s |

## 1. Frontend role, React skills

**Expected:** Frontend-specific roadmap

**Request:** `POST /career/analyze`

```json
{
  "targetRole": "Frontend Developer",
  "currentSkills": [
    "HTML",
    "CSS",
    "JavaScript",
    "React"
  ],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

**Response:** HTTP 200

```json
{
  "response": "1. Current market requirements (from search)\n\nA small sample of India-based fresher, junior and internship listings repeatedly asks for HTML5, CSS3, JavaScript (including ES6+) and familiarity with React. Responsive layouts, reusable components, Git/GitHub, debugging and problem-solving also recur. Some roles specifically mention React Hooks and state management, REST API integration, and turning design mockups into working pages.\n\nTypeScript and automated testing appear in some results, but several of those listings ask for experienced developers. Treat these as useful next steps—not universal fresher requirements. Listings are a sample of the market, not a comprehensive survey; requirements vary by employer and role.\n\n2. Existing strengths\n\nYour HTML, CSS, JavaScript and React skills match the main technologies appearing in the sampled junior/fresher roles. You already have the right foundation; focus next on demonstrating practical use through finished projects, rather than just adding more technologies to your skills list.\n\n3. Skill gaps and priorities\n\nHigh — Build confidence with responsive layouts, React components and Hooks, state management, REST APIs/JSON, and Git/GitHub. Your profile lists these technologies generally, but doesn’t specify your experience with them.\n\nMedium — Practice debugging, browser developer tools, form validation, and accessibility basics. Learn to test your pages at different screen sizes and explain your implementation choices.\n\nLow — Explore TypeScript and a testing tool such as React Testing Library after strengthening the fundamentals. These are useful extensions, but the fresher-focused sample emphasizes core frontend skills first.\n\n4. Four-week learning roadmap\n\nWeek 1 — Review semantic HTML, modern CSS, Flexbox/Grid and responsive design. Recreate two simple page sections from a design reference; check them on mobile and desktop.\n\nWeek 2 — Build a React interface using reusable components, props, Hooks and forms. Add validation and clear loading, empty and error states.\n\nWeek 3 — Connect the app to a public REST API. Practise asynchronous requests, displaying results, handling errors, and using Git branches and commits.\n\nWeek 4 — Polish one project: check keyboard navigation and responsive behavior, fix bugs, write a concise README, and deploy it. Practise explaining the project and your trade-offs.\n\n5. Project recommendations\n\n- Responsive product catalogue: search, filters, item details and API-backed data. Demonstrates responsive UI, React, state and API handling.\n- Task or habit tracker: create, edit, delete and filter items; persist data locally. Demonstrates forms, component design and state management.\n- Dashboard: fetch API data and display it in cards or charts, with loading/error states and mobile-friendly layouts. Demonstrates data handling and UI polish.\n\n6. Sources\n\nhttps://www.placementindia.com/job-search/frontend-developer-fresher-jobs.htm\nhttps://in.linkedin.com/jobs/view/front-end-developer-intern-html-css-javascript-react-remote-at-crossing-infotech-4485134383\nhttps://career.cisin.com/job/junior-front-end-developers-jobs?PageSpeed=noscript\nhttps://www.qualwebs.com/career/junior-frontend-developer\nhttps://www.foundit.in/job/indianic-frontend-developer-react-js-angularjs-indianic-infotech-limited-ahmedabad-39924221"
}
```

**Server terminal log**

```text
[career] tool #1: tavily_search({"query":"Frontend Developer fresher junior job requirements India 2025 React JavaScript","topic":"general","searchDepth":"advanced"}) -> success: {"query":"Frontend Developer fresher junior job requirements India 2025 React JavaScript","follow_up_questions":null,"answer":null,"images":[],"results":[{"url"…
[career] tool #2: tavily_search({"query":"Frontend developer skills in demand India React TypeScript testing accessibility jobs 2025","topic":"general","searchDepth":"advanced"}) -> success: {"query":"Frontend developer skills in demand India React TypeScript testing accessibility jobs 2025","follow_up_questions":null,"answer":null,"images":[],"resu…
[career] tool #3: tavily_search({"query":"Junior frontend engineer India entry level job requirements HTML CSS JavaScript React Git API","topic":"general","searchDepth":"advanced"}) -> success: {"query":"Junior frontend engineer India entry level job requirements HTML CSS JavaScript React Git API","follow_up_questions":null,"answer":null,"images":[],"r…
[career] searches=3 failed=0 uniqueUrls=14
```

## 2. Backend role, Node.js skills

**Expected:** Backend-specific roadmap

**Request:** `POST /career/analyze`

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": [
    "JavaScript",
    "Node.js",
    "Express",
    "MongoDB"
  ],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

**Response:** HTTP 200

```json
{
  "response": "1. Current market requirements (from search) — what repeatedly appears in the results\n\nThis is a small sample of India-based fresher, intern and junior-role listings—not a complete survey of the market. Across the results, recurring requirements include JavaScript/Node.js fundamentals, asynchronous programming, an Express.js or similar framework, REST APIs and HTTP/JSON, database knowledge, and Git. Several fresher-oriented listings ask for basic SQL and relational database concepts alongside NoSQL familiarity. Listings also mention authentication, input validation, error handling, API security, and testing/debugging. Docker, cloud platforms and Redis appear as additional or preferred skills in some junior listings, rather than universal fresher requirements.\n\n2. Existing strengths — the student's skills that match those requirements\n\nJavaScript, Node.js, Express and MongoDB align well with the stack in several sampled listings. The student already has a relevant starting point for building server-side applications and working with a NoSQL database. The profile does not specify project experience or depth of knowledge, so these skills should be demonstrated with working code and clearly explained design decisions.\n\n3. Skill gaps and priorities — ordered High / Medium / Low\n\nHigh: Show practical REST API design with HTTP methods, validation, consistent error handling and documentation. Add authentication/authorization and basic API security. These are recurring requirements in Node.js listings.\n\nHigh: Learn SQL and relational database basics—especially queries, joins and schema relationships. MongoDB is useful, but multiple fresher and junior results also mention SQL or PostgreSQL/MySQL.\n\nHigh: Use Git/GitHub confidently and test APIs; the profile does not list either. Include debugging and automated tests where possible.\n\nMedium: Strengthen JavaScript async/await, promises and error handling; these appear in Node.js requirements.\n\nMedium: Learn Docker basics and deploy an application. Some results list Docker or cloud exposure as an advantage, not a universal prerequisite.\n\nLow: Explore Redis/caching or NestJS after the core skills; these appear in some listings but are less consistent for entry-level roles.\n\n4. Four-week learning roadmap — Week 1 to Week 4, each with concrete goals\n\nWeek 1: Review async JavaScript, Node.js and Express. Build a small REST API with CRUD routes, clear status codes, validation and centralized error handling. Track work in Git.\n\nWeek 2: Add PostgreSQL or MySQL. Practice basic queries, joins and relationships; connect it to the API and document the schema.\n\nWeek 3: Add login and authorization, secure password handling, and API tests. Document endpoints and test them with Postman or a similar tool.\n\nWeek 4: Containerize with Docker, deploy the API, write a clear README, and polish the GitHub repository. Be ready to explain design choices and trade-offs.\n\n5. Project recommendations — 2-3 portfolio projects that close the gaps\n\n- Task/project management API: users, projects, task status, role-based access, validation and tests.\n- Inventory and orders API: relational schema, joins, stock updates, error handling and documented endpoints.\n- Personal finance API: transaction CRUD, categories, authentication and summary queries; deploy it and provide setup instructions.\n\n6. Sources — the URLs from the search results you actually used, one per line\n\nhttps://in.linkedin.com/jobs/view/backend-developer-intern-node-js-python-rest-apis-sql-remote-at-crossing-infotech-4483642605\nhttps://www.glassdoor.co.in/Job/junior-backend-developer-jobs-SRCH_KO0,24.htm\nhttps://cutshort.io/job/Node-js-Backend-Developer-Chennai-The-Hub-WbnAllUQ\nhttps://talynce.com/jobs/backend-developer-remote-india-21416592\nhttps://www.shine.com/jobs/backend-developer-intern-entry-level-fresher-python-nodejs-sql-rest/crossing-infotech/19555206"
}
```

**Server terminal log**

```text
[career] tool #1: tavily_search({"query":"Backend Developer fresher entry level job requirements India 2025 Node.js JavaScript MongoDB REST API"}) -> success: {"query":"Backend Developer fresher entry level job requirements India 2025 Node.js JavaScript MongoDB REST API","follow_up_questions":null,"answer":null,"image…
[career] tool #2: tavily_search({"query":"Junior backend developer India skills in demand Node.js SQL cloud Docker testing job requirements"}) -> success: {"query":"Junior backend developer India skills in demand Node.js SQL cloud Docker testing job requirements","follow_up_questions":null,"answer":null,"images":[…
[career] tool #3: tavily_search({"query":"Backend developer fresher India job description 2025 Java Node.js REST API SQL Git"}) -> success: {"query":"Backend developer fresher India job description 2025 Java Node.js REST API SQL Git","follow_up_questions":null,"answer":null,"images":[],"results":[{"…
[career] searches=3 failed=0 uniqueUrls=12
```

## 3. AI Engineer, no AI skills

**Expected:** Beginner-friendly plan

**Request:** `POST /career/analyze`

```json
{
  "targetRole": "AI Engineer",
  "currentSkills": [],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

**Response:** HTTP 200

```json
{
  "response": "1. Current market requirements (from search)\n\nThis is a small sample of Indian job listings and job-market summaries, not a complete picture of hiring. Across the fresher/junior-focused results, the recurring requirements are:\n\n- Python, plus practical use of NumPy, pandas and scikit-learn.\n- Foundations in machine learning, data preparation and model evaluation; some listings also mention neural networks and deep learning.\n- Exposure to generative AI and language models. One entry-level listing mentions BERT, GPT or Gemini; another junior-role listing asks for LLMs, prompts, RAG and NLP.\n- Evidence of applied work: project experience is specifically mentioned in fresher-oriented results. Some junior roles also call for Git, REST APIs and SQL.\n- Frameworks such as PyTorch or TensorFlow appear as expected or useful experience, though the exact framework varies.\n\nThe sample suggests building programming and ML fundamentals before specializing in GenAI. Requirements differ between listings, so treat this as a snapshot rather than a universal checklist.\n\n2. Existing strengths\n\nNo current skills were listed, so there are no established technical strengths to map yet. As a beginner, focus first on Python and learn by making small, working projects.\n\n3. Skill gaps and priorities\n\nHigh — Python fundamentals; basic data structures; NumPy and pandas; introductory statistics; core ML concepts and scikit-learn; Git/GitHub; one complete, documented project.\n\nMedium — SQL basics; evaluation metrics; PyTorch or TensorFlow fundamentals; NLP and LLM concepts; using an LLM API and building a simple RAG system.\n\nLow — Cloud services, Docker, advanced deep learning, fine-tuning and multiple frameworks. These can wait until you can build and explain a basic end-to-end application.\n\n4. Four-week learning roadmap\n\nWeek 1 — Learn Python basics: variables, loops, functions, lists/dictionaries, files and simple debugging. Practice small exercises and use Git to save work.\n\nWeek 2 — Learn NumPy, pandas and basic statistics. Load a dataset, clean it, explore it and write a short explanation of what you found. Start basic SQL queries.\n\nWeek 3 — Learn supervised ML with scikit-learn: train/test split, regression and classification, and accuracy/precision/recall. Build a small model and explain its limitations.\n\nWeek 4 — Learn introductory LLM/API and RAG concepts. Build a simple document-question-answering prototype, publish it on GitHub, and write clear setup instructions and a short project summary.\n\n5. Project recommendations\n\n- Dataset prediction: clean a public dataset, train a scikit-learn model, report suitable evaluation metrics and explain errors.\n- Document Q&A prototype: use an LLM API and a small set of documents; describe retrieval and show example questions and answers. Don’t present it as reliable without testing.\n- Text classifier: classify reviews or support messages with a simple NLP approach; document the dataset, evaluation and failure cases.\n\n6. Sources\n\nhttps://www.takeofftalent.com/2025/08/msci-is-hiring-for-fresher-entry-level.html\nhttps://devsunite.com/jobs/keywords-studios-ai-engineer-fresher-entry-level-pune-division-jun2026\nhttps://in.linkedin.com/jobs/view/junior-ai-python-data-science-developer-at-coach-wallah-it-solutions-pvt-ltd-4432341112\nhttps://jobviareferral.com/🚀freshers-hiring-at-statusneo-hiring-junior-ai-ml-engineer-remote-2025-2026-graduates-₹10-14-lpa-apply-now"
}
```

**Server terminal log**

```text
[career] tool #1: tavily_search({"query":"AI Engineer fresher entry level job requirements India 2025 Python machine learning","searchDepth":"advanced","topic":"general"}) -> success: {"query":"AI Engineer fresher entry level job requirements India 2025 Python machine learning","follow_up_questions":null,"answer":null,"images":[],"results":[{…
[career] tool #2: tavily_search({"query":"AI Engineer India skills in demand job description Python LLM RAG entry level 2025","searchDepth":"advanced","topic":"general"}) -> success: {"query":"AI Engineer India skills in demand job description Python LLM RAG entry level 2025","follow_up_questions":null,"answer":null,"images":[],"results":[{"…
[career] tool #3: tavily_search({"query":"junior AI engineer India careers requirements machine learning Python SQL 2025","searchDepth":"advanced","topic":"general"}) -> success: {"query":"junior AI engineer India careers requirements machine learning Python SQL 2025","follow_up_questions":null,"answer":null,"images":[],"results":[{"url"…
[career] searches=3 failed=0 uniqueUrls=13
```

## 4. Different target location (Berlin, Germany)

**Expected:** Location-relevant research

**Request:** `POST /career/analyze`

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": [
    "Java",
    "Spring Boot"
  ],
  "experienceLevel": "Junior (1 year)",
  "location": "Berlin, Germany"
}
```

**Response:** HTTP 200

```json
{
  "response": "1. Current market requirements (from search)\n\nIn this small sample of Berlin-area and Germany-wide listings, Java and Spring Boot recur most clearly for backend work. SQL or PostgreSQL and Docker also appear repeatedly. Some listings mention REST APIs, microservices or distributed systems, and CI/CD; Linux and Kubernetes appear in several more experienced-role descriptions. GitLab appears in one listing. The sample includes many senior jobs, so those requirements should not be read as a definitive junior-role checklist or as a complete picture of the Berlin market.\n\n2. Existing strengths\n\nYour Java and Spring Boot experience directly matches the most consistent skills in the results. With one year of experience, you have a relevant foundation for junior roles; the search sample does not provide enough detail to assess how deeply you use either technology.\n\n3. Skill gaps and priorities\n\nHigh\n- SQL and relational databases: strengthen practical SQL and learn PostgreSQL, both mentioned in multiple listings.\n- Docker: build confidence running and packaging an application in containers.\n- REST APIs: practise designing and implementing endpoints; APIs appear in the search results.\n\nMedium\n- Testing and maintainability: develop these alongside API work so you can demonstrate reliable backend code.\n- CI/CD and Git: get comfortable with a basic automated build/test pipeline. CI/CD appears in listings; GitLab is mentioned in one.\n\nLow\n- Microservices, Linux and Kubernetes: learn the concepts, but prioritize core Java, SQL and Docker first. These appear in the sample, often in roles asking for more experience.\n\n4. Four-week learning roadmap\n\nWeek 1 — Database foundations: practise SQL queries, joins, constraints and indexes; connect Spring Boot to PostgreSQL and model a few related entities.\n\nWeek 2 — API development: build a REST API with CRUD operations, validation, error responses and pagination. Add tests for key endpoints.\n\nWeek 3 — Docker and integration: containerize the application and database, run them together, and document setup steps. Practise debugging application/database connectivity.\n\nWeek 4 — Delivery and polish: add a basic CI pipeline to run tests and package the app. Improve the README, include example requests, and explain your design choices.\n\n5. Project recommendations\n\n- Task or habit tracker API: PostgreSQL-backed CRUD, validation, pagination, tests and Docker Compose.\n- Personal finance transaction API: relational data model, filtering and summaries, careful error handling, and test coverage.\n- Booking or inventory service: REST endpoints, SQL constraints and a small CI pipeline; keep it as a single service initially, with microservices as a later extension.\n\n6. Sources\n\nhttps://www.stepstone.de/jobs/java-spring-developer/in-berlin\nhttps://www.stepstone.de/jobs/spring-boot-developer/in-berlin\nhttps://www.stepstone.de/jobs/java-backend-developer\nhttps://www.stepstone.de/jobs/junior-backend-developer\nhttps://www.xing.com/jobs/koeln-java-spring-boot-softwareentwickler-voll-teilzeit-159263707"
}
```

**Server terminal log**

```text
[career] tool #1: tavily_search({"query":"Junior Backend Developer Java Spring Boot requirements Berlin Germany 2025 jobs","includeDomains":["linkedin.com"],"searchDepth":"advanced"}) -> success: {"query":"Junior Backend Developer Java Spring Boot requirements Berlin Germany 2025 jobs","follow_up_questions":null,"answer":null,"images":[],"results":[{"url…
[career] tool #2: tavily_search({"query":"Java Backend Developer Berlin Germany skills requirements Spring Boot SQL Docker job","includeDomains":["stepstone.de"],"searchDepth":"advanced"}) -> success: {"query":"Java Backend Developer Berlin Germany skills requirements Spring Boot SQL Docker job","follow_up_questions":null,"answer":null,"images":[],"results":[…
[career] tool #3: tavily_search({"query":"Backend Entwickler Java Berlin Anforderungen Junior Spring Boot SQL Git Docker","includeDomains":["xing.com"],"searchDepth":"advanced"}) -> success: {"query":"Backend Entwickler Java Berlin Anforderungen Junior Spring Boot SQL Git Docker","follow_up_questions":null,"answer":null,"images":[],"results":[{"url"…
[career] searches=3 failed=0 uniqueUrls=15
```

## 5. Missing target role

**Expected:** HTTP 400

**Request:** `POST /career/analyze`

```json
{
  "currentSkills": [
    "JavaScript"
  ],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

**Response:** HTTP 400

```json
{
  "error": "Invalid request",
  "details": [
    "targetRole must be a non-empty string."
  ]
}
```

## 6. currentSkills is not an array

**Expected:** HTTP 400

**Request:** `POST /career/analyze`

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": "JavaScript, Node.js",
  "experienceLevel": "Fresher",
  "location": "India"
}
```

**Response:** HTTP 400

```json
{
  "error": "Invalid request",
  "details": [
    "currentSkills must be an array of strings (an empty array is allowed)."
  ]
}
```
