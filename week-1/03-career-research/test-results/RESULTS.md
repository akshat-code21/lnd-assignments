# Assignment 03 — AI Career Research Assistant — Live Test Results

- Run at: 2026-12-07T06:37:36.079Z
- Model: `gpt-6.2-sol`
- Automated checks passed: **6/6** (HTTP status plus deterministic content checks where defined).
- AI wording varies between runs; the responses below are copied verbatim from this run.

| # | Scenario | Expected | HTTP | Content check | Time |
| --- | --- | --- | --- | --- | ---: |
| 1 | Frontend role, React skills | Frontend-specific roadmap | 200 ✅ | ✅ | 22.5s |
| 2 | Backend role, Node.js skills | Backend-specific roadmap | 200 ✅ | ✅ | 27.3s |
| 3 | AI Engineer, no AI skills | Beginner-friendly plan | 200 ✅ | ✅ | 22.0s |
| 4 | Different target location (Berlin, Germany) | Location-relevant research | 200 ✅ | ✅ | 21.4s |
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
  "response": "1. Current market requirements (from search)\n\nIn this small sample of India-based fresher and 0–2 year postings, the recurring foundation was HTML, CSS, modern JavaScript (ES6+), and React. Several postings also asked for responsive layouts, reusable React components, Git/GitHub, and REST API integration. Translating UI designs into working pages and checking cross-browser compatibility appeared in some postings.\n\nTypeScript was required in one posting and preferred in another. Next.js and Tailwind CSS appeared in some listings, but not consistently. This is a snapshot of the postings reviewed, not a survey of the whole Indian market.\n\n2. Existing strengths\n\nYour HTML, CSS, JavaScript, and React match the core stack in the sample. As a fresher, your next step is to show what you can build with them: a responsive interface with reusable components, real data, and a repository someone else can run. At least one 0–2 year posting explicitly accepted personal or academic projects as relevant experience.\n\n3. Skill gaps and priorities\n\nHigh — Verify the skills not shown on your profile: responsive CSS, Git/GitHub, and REST API integration. Be able to build a mobile-first layout, work on a Git branch, and handle loading, empty, and error states when fetching data.\n\nMedium — Learn enough TypeScript to type React props, form values, and API responses. Practise turning a design mockup into a page that works across screen sizes and browsers.\n\nLow — Add Next.js or Tailwind CSS if the roles you shortlist ask for them. Don’t delay finishing a project to learn both.\n\n4. Four-week learning roadmap\n\nWeek 1 — Recreate a mockup with semantic HTML, Flexbox, and Grid. Check it at phone, tablet, and desktop widths. Push it to GitHub with clear commits and a short README.\n\nWeek 2 — Build a React app that fetches data from a public REST API. Add search and explicit loading, empty, and error states. Use a feature branch and open a pull request for your own review.\n\nWeek 3 — Convert the app’s main components to TypeScript. Type the API response and component props. Check keyboard navigation and test the layout in two browsers.\n\nWeek 4 — Deploy the app, document setup and design decisions, and add screenshots. Practise a two-minute walkthrough explaining how you structured the components and handled a failed request. Start applying with the live demo and repository linked.\n\n5. Project recommendations\n\n- Searchable catalogue: Build a book or product browser with a public API, search, filters, and a detail view. Use it to demonstrate typed data, reusable components, and clear network states.\n- Responsive dashboard: Recreate a mockup with a desktop table and a mobile card layout. Add a validated form and show how the interface behaves at different screen widths.\n\n6. Sources\n\nhttps://www.jobleads.com/in/job/react-js-developer-jobs-for-freshers--delhi--e2e87339bf96b4dfe7e13c1c7a49bc6c5\nhttps://jobsfrontrunner.com/jobs/data-eminence-react-developer-data-eminence-ob3p\nhttps://www.placement-officer.com/2026/09/data-eminence-hiring-frontend-developer.html\nhttps://in.indeed.com/q-frontend-developer-react-typescript-jobs.html"
}
```

**Server terminal log**

```text
[career] tool #1: tavily_search({"query":"India fresher frontend developer React 0 1 years job requirements 2026 HTML CSS JavaScript Git REST API responsive job posting"}) -> success: {"query":"India fresher frontend developer React 0 1 years job requirements 2026 HTML CSS JavaScript Git REST API responsive job posting","follow_up_questions":…
[career] tool #2: tavily_search({"query":"India junior frontend developer fresher React job 2026 TypeScript Git responsive REST API 0-2 years India job listing"}) -> success: {"query":"India junior frontend developer fresher React job 2026 TypeScript Git responsive REST API 0-2 years India job listing","follow_up_questions":null,"ans…
[career] tool #3: tavily_search({"query":"India entry level frontend engineer react 2026 fresher careers Frontend developer India 0-1 years testing TypeScript Git job"}) -> success: {"query":"India entry level frontend engineer react 2026 fresher careers Frontend developer India 0-1 years testing TypeScript Git job","follow_up_questions":nu…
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
  "response": "1. Current market requirements (from search)\n\nIn a small sample of Indian fresher, junior, and internship postings focused on Node.js, the clearest recurring requirements were JavaScript (ES6+), Node.js, REST APIs and HTTP fundamentals, database basics, and Git/GitHub. Express appeared in several postings. MongoDB was relevant, but relational databases—particularly MySQL or PostgreSQL—also appeared repeatedly. Some roles asked for authentication, input validation, debugging, or API testing. TypeScript, NestJS, and Docker appeared in individual listings rather than as consistent requirements. This is a snapshot of Node.js-focused postings, not a survey of the entire Indian backend market or confirmation that each role is still open.\n\n2. Existing strengths\n\nYour JavaScript, Node.js, Express, and MongoDB skills match the stack in several sampled roles. You don’t need to switch stacks to start applying. As a fresher, your best next step is to show what you can build with that stack: a documented API that handles both successful requests and common errors.\n\n3. Skill gaps and priorities\n\nHigh — If you haven’t already, practise REST endpoint design, HTTP status codes, validation, and consistent error responses. Learn Git branching and pull requests. Pick one relational database (PostgreSQL or MySQL) and practise joins, foreign keys, and basic queries.\n\nMedium — Add authentication and role-based authorization. Use Postman to exercise endpoints and write automated tests for success, invalid input, and denied access.\n\nLow — Explore TypeScript, NestJS, or Docker after you can build, test, and explain one complete API. Start with whichever appears in the postings you want to apply to.\n\n4. Four-week learning roadmap\n\nWeek 1 — Build an Express/MongoDB task API with create, read, update, and delete endpoints. Add validation and clear error responses; commit each feature on a branch and merge it through a pull request.\n\nWeek 2 — Build a small PostgreSQL inventory schema with products, orders, and order items. Write a join that returns order details, then expose it through an Express endpoint.\n\nWeek 3 — Add login and user/admin permissions to the task API. Publish a Postman collection and automate tests for valid requests, bad input, and unauthorized access.\n\nWeek 4 — Polish both repositories with setup steps, sample requests, and test commands. Practise a two-minute walkthrough explaining your data model and one bug you fixed. Start applying to fresher and 0–1 year roles.\n\n5. Project recommendations\n\n- Team Task API (Express + MongoDB): Let users manage their own tasks and admins manage all tasks. Show permission checks, validation, and automated tests.\n- Inventory and Orders API (Express + PostgreSQL): Model product and order relationships and use a transaction to create an order and update stock together. Include sample data so reviewers can try it quickly.\n\n6. Sources\n\nhttps://www.jobleads.com/in/job/junior-backend-developer-node-js--india--ed78a9858262f9f81929257244d20f0bf\nhttps://internshala.com/internship/detail/work-from-home-backend-developer-intern-nodejs-nestjs-internship-at-ageit-endorse-india-technology1774686968\nhttps://www.jobleads.com/in/job/backend-developer-intern-entry-level-fresher-node-js-mongodb-authentication-remote--india--e35a6135693f8e5748f0c79eec5ff09db\nhttps://bestkaam.com/job/junior-backend-developer-magen-daniel-systems-bengaluru-0-2-years-693685"
}
```

**Server terminal log**

```text
[career] tool #1: tavily_search({"query":"India fresher junior backend developer Node.js Express MongoDB SQL Git REST API job requirements 2026 0-1 years"}) -> success: {"query":"India fresher junior backend developer Node.js Express MongoDB SQL Git REST API job requirements 2026 0-1 years","follow_up_questions":null,"answer":n…
[career] tool #2: tavily_search({"query":"India backend engineer intern fresher Node.js 2026 job posting REST APIs PostgreSQL testing Git India entry level"}) -> success: {"query":"India backend engineer intern fresher Node.js 2026 job posting REST APIs PostgreSQL testing Git India entry level","follow_up_questions":null,"answer"…
[career] tool #3: tavily_search({"query":"India junior backend developer Node.js TypeScript 0-2 years 2026 careers REST SQL Docker fresher job posting"}) -> success: {"query":"India junior backend developer Node.js TypeScript 0-2 years 2026 careers REST SQL Docker fresher job posting","follow_up_questions":null,"answer":null…
[career] searches=3 failed=0 uniqueUrls=14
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
  "response": "1. Current market requirements (from search) — what repeatedly appears in the results\n\nPython was the clearest recurring requirement in the Indian fresher AI Engineer and related AI/ML listings and summaries reviewed. Two skill clusters stood out:\n\n- AI/ML fundamentals: data preprocessing, model training and evaluation, and familiarity with libraries such as pandas and scikit-learn.\n- Software and generative AI: SQL and REST APIs appeared across the sample. GenAI-focused roles also mentioned LLM APIs, prompting, and retrieval-augmented generation (RAG), where an app retrieves relevant documents before generating an answer.\n\nGit, FastAPI, and PyTorch or TensorFlow also appeared, but the tools varied by role. This is a small sample of job-board listings and hiring summaries, not a survey of the entire Indian market or confirmation that individual vacancies are still open.\n\n2. Existing strengths — the student's skills that match those requirements\n\nNo technical skills or projects were listed, so there are no demonstrated matches yet. As a complete beginner, your first goal is to write and explain a small Python program without following a tutorial line by line.\n\n3. Skill gaps and priorities — ordered High / Medium / Low\n\n- High: Python, basic Git, SQL queries, and enough pandas and scikit-learn to clean a dataset, train a simple model, and evaluate it on data the model hasn’t seen.\n- Medium: REST APIs and JSON, then one LLM API and a small RAG demo if you’re targeting GenAI roles.\n- Low for the first month: PyTorch or TensorFlow, Docker, cloud deployment, and agent frameworks. Revisit these once you can build and explain a basic project.\n\n4. Four-week learning roadmap — Week 1 to Week 4\n\nWeek 1: Learn variables, loops, functions, and file reading. Write a script that reads a CSV and prints a summary. Save it in a Git repository.\n\nWeek 2: Use pandas to handle missing values and filter rows. Load the same dataset into SQLite and write queries using WHERE, GROUP BY, and JOIN.\n\nWeek 3: Train a simple scikit-learn classifier. Split the data into training and test sets, compare your model with a majority-class baseline, and explain two errors.\n\nWeek 4: Package the classifier behind one FastAPI endpoint that accepts JSON. Add a sample request and setup instructions to the README so someone else can run it. If the model still needs work, polish it before adding the API.\n\n5. Project recommendations — 2–3 portfolio projects that close the gaps\n\n- Support-ticket classifier: Use a public dataset to predict ticket categories. Show your baseline, test results, and misclassified examples. Start here; it fits the four-week roadmap.\n- Campus FAQ assistant: After the first month, build a small RAG app over public college FAQs. Return source links with answers and test whether the app says “I don’t know” when the documents don’t support an answer.\n\n6. Sources — the URLs from the search results you actually used, one per line\n\nhttps://prokopi.in/guides/ai-engineer-roadmap\nhttps://www.glassdoor.co.in/Job/ai-ml-engineer-for-fresher-jobs-SRCH_IN115_KO0,26.htm\nhttps://www.jobaaj.com/jobs/ai-engineer-fresher-jobs-in-india-noida\nhttps://www.ownyourcareer.in/blog/ai-engineer-career-india-2026-complete-guide-roadmap-salary-jobs"
}
```

**Server terminal log**

```text
[career] tool #1: tavily_search({"query":"India fresher AI Engineer 0-1 years job Python machine learning SQL 2026 entry level India AI Engineer associate graduate requirements"}) -> success: {"query":"India fresher AI Engineer 0-1 years job Python machine learning SQL 2026 entry level India AI Engineer associate graduate requirements","follow_up_que…
[career] tool #2: tavily_search({"query":"India junior AI Engineer fresher job 2026 Python LLM RAG FastAPI machine learning 0-1 years careers India AI engineer"}) -> success: {"query":"India junior AI Engineer fresher job 2026 Python LLM RAG FastAPI machine learning 0-1 years careers India AI engineer","follow_up_questions":null,"ans…
[career] tool #3: tavily_search({"query":"India 2026 AI ML engineer fresher graduate entry level 0-1 years AI engineer job scikit-learn pandas Git Bengaluru Pune Hyderabad careers"}) -> success: {"query":"India 2026 AI ML engineer fresher graduate entry level 0-1 years AI engineer job scikit-learn pandas Git Bengaluru Pune Hyderabad careers","follow_up_…
[career] searches=3 failed=0 uniqueUrls=15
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
  "response": "1. Current market requirements (from search)\n\nJava is the clearest match in the Berlin sample. One explicitly junior listing asks for initial Java or JavaScript experience and includes developing, testing, and integrating Java EE software. Spring Boot and relational databases recur in the broader Berlin Java backend listings, with SQL or PostgreSQL mentioned alongside the framework. Testing also appears in multiple results; one Berlin backend listing names JUnit and Mockito.\n\nREST APIs appear in a Germany-wide junior Java result and in broader backend results, while Docker appears in several Berlin listings that are not clearly junior. Both are worth practicing, but the evidence is stronger for Java and SQL than for Docker as a junior requirement. This is a small, mixed-level sample, not a survey of Berlin hiring or a confirmation that every listing is still open.\n\n2. Existing strengths\n\nJava and Spring Boot already give you a relevant foundation. With one year of experience, target explicitly junior roles and those asking for initial practical experience. On your CV, show what you personally built, tested, or fixed with Java and Spring Boot, rather than listing the technologies alone.\n\n3. Skill gaps and priorities\n\nHigh — If you haven’t already, demonstrate that you can build a REST API backed by PostgreSQL. Practice SQL joins and constraints, request validation, and consistent error responses.\n\nMedium — Add JUnit tests for business logic and integration tests for API and database behavior. Learn enough Docker to let a reviewer run your application and database locally.\n\nLow — Defer Kubernetes and broader cloud tooling until you can show a well-tested service or an individual posting makes them relevant. Check degree and language requirements per posting; your profile doesn’t specify either.\n\n4. Four-week learning roadmap\n\nWeek 1 — Build a Spring Boot API with four endpoints. Add input validation and consistent responses for invalid input and missing records.\n\nWeek 2 — Replace in-memory storage with PostgreSQL. Model two related tables, add a schema migration, and write a join query for a reporting endpoint.\n\nWeek 3 — Write JUnit tests for core business rules and integration tests for successful requests, invalid input, and a database constraint violation.\n\nWeek 4 — Run the API and database with Docker Compose. Verify the setup from a clean checkout, document three example requests, and turn your most relevant work into two CV bullets.\n\n5. Project recommendations\n\nBuild one project well before starting the second:\n\n- Appointment booking API: model appointments and availability in PostgreSQL, reject duplicate bookings, and test the conflict response.\n- Inventory API: record stock movements, prevent negative stock, and expose a low-stock report backed by a SQL query. Include tests and a one-command local setup.\n\n6. Sources\n\nhttps://www.stepstone.de/jobs/java-backend-developer/in-berlin\nhttps://www.stepstone.de/jobs/spring-boot-developer/in-berlin\nhttps://www.iitjobs.com/job/backend-engineer-berlin-germany-24508\nhttps://www.indeed.com/q-junior-java-developer-germany-jobs.html"
}
```

**Server terminal log**

```text
[career] tool #1: tavily_search({"query":"Berlin Germany junior backend developer Java Spring Boot SQL job requirements 2026 1 year junior backend engineer Berlin stellenangebote"}) -> success: {"query":"Berlin Germany junior backend developer Java Spring Boot SQL job requirements 2026 1 year junior backend engineer Berlin stellenangebote","follow_up_q…
[career] tool #2: tavily_search({"query":"Berlin Junior Backend Engineer developer jobs 2026 Java Spring Boot REST Docker SQL Junior Softwareentwickler Backend Berlin job requirements"}) -> success: {"query":"Berlin Junior Backend Engineer developer jobs 2026 Java Spring Boot REST Docker SQL Junior Softwareentwickler Backend Berlin job requirements","follow…
[career] tool #3: tavily_search({"query":"Berlin junior backend developer Java Spring Boot Berlin junior 2026 jobs 0-2 years PostgreSQL testing German career"}) -> success: {"query":"Berlin junior backend developer Java Spring Boot Berlin junior 2026 jobs 0-2 years PostgreSQL testing German career","follow_up_questions":null,"answe…
[career] searches=3 failed=0 uniqueUrls=10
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
