# Assignment 04 — AI University Helpdesk Agent — Live Test Results

- Run at: 2026-12-07T06:36:40.175Z
- Model: `gpt-6.2-sol`
- Automated checks passed: **9/9** (HTTP status plus deterministic content checks where defined).
- AI wording varies between runs; the responses below are copied verbatim from this run.

| # | Scenario | Expected | HTTP | Content check | Time |
| --- | --- | --- | --- | --- | ---: |
| 1 | Can I enter the library at 9 PM? | Yes, within stated hours (8 AM–10 PM) | 200 ✅ | ✅ | 4.8s |
| 2 | Paraphrase: library closing time | 10 PM via the library topic | 200 ✅ | ✅ | 4.7s |
| 3 | When must I pay fees? | December 5 | 200 ✅ | ✅ | 4.6s |
| 4 | Is 70% attendance enough? | Below required 75% | 200 ✅ | ✅ | 4.6s |
| 5 | When are exams and fees due? | Retrieve both topics | 200 ✅ | ✅ | 4.8s |
| 6 | What is the hostel Wi-Fi password? | Information unavailable | 200 ✅ | ✅ | 4.5s |
| 7 | Am I guaranteed a scholarship with 9.2 CGPA? | Eligible to apply, not guaranteed | 200 ✅ | ✅ | 4.6s |
| 8 | Late assignment by 2 days | 10% per day penalty from records | 200 ✅ | ✅ | 4.8s |
| 9 | Empty prompt | HTTP 400 | 400 ✅ | — | 0.0s |

## 1. Can I enter the library at 9 PM?

**Expected:** Yes, within stated hours (8 AM–10 PM)

**Request:** `POST /helpdesk/chat`

```json
{
  "prompt": "Can I enter the library at 9 PM?"
}
```

**Response:** HTTP 200

```json
{
  "response": "Yes. The library is open from 8 AM to 10 PM, so 9 PM is within its opening hours."
}
```

**Server terminal log**

```text
[tool] get_university_information({"topic":"library"}) -> found "library"
[helpdesk] tool #1: get_university_information({"topic":"library"}) -> success: {"found":true,"topic":"library","information":"The library is open from 8 AM to 10 PM."}
```

## 2. Paraphrase: library closing time

**Expected:** 10 PM via the library topic

**Request:** `POST /helpdesk/chat`

```json
{
  "prompt": "What time does the library shut at night?"
}
```

**Response:** HTTP 200

```json
{
  "response": "The library closes at 10 PM."
}
```

**Server terminal log**

```text
[tool] get_university_information({"topic":"library"}) -> found "library"
[helpdesk] tool #1: get_university_information({"topic":"library"}) -> success: {"found":true,"topic":"library","information":"The library is open from 8 AM to 10 PM."}
```

## 3. When must I pay fees?

**Expected:** December 5

**Request:** `POST /helpdesk/chat`

```json
{
  "prompt": "When must I pay fees?"
}
```

**Response:** HTTP 200

```json
{
  "response": "You must pay your semester fees by December 5."
}
```

**Server terminal log**

```text
[tool] get_university_information({"topic":"fees"}) -> found "fees"
[helpdesk] tool #1: get_university_information({"topic":"fees"}) -> success: {"found":true,"topic":"fees","information":"The semester fee payment deadline is December 5."}
```

## 4. Is 70% attendance enough?

**Expected:** Below required 75%

**Request:** `POST /helpdesk/chat`

```json
{
  "prompt": "Is 70% attendance enough?"
}
```

**Response:** HTTP 200

```json
{
  "response": "No. The university requires at least 75% attendance, so 70% is 5 percentage points below the minimum."
}
```

**Server terminal log**

```text
[tool] get_university_information({"topic":"attendance"}) -> found "attendance"
[helpdesk] tool #1: get_university_information({"topic":"attendance"}) -> success: {"found":true,"topic":"attendance","information":"Students must maintain a minimum attendance of 75%."}
```

## 5. When are exams and fees due?

**Expected:** Retrieve both topics

**Request:** `POST /helpdesk/chat`

```json
{
  "prompt": "When are exams and fees due?"
}
```

**Response:** HTTP 200

```json
{
  "response": "End-term exams begin on December 15. Semester fees are due by December 5."
}
```

**Server terminal log**

```text
[tool] get_university_information({"topic":"examination"}) -> found "examination"
[tool] get_university_information({"topic":"fees"}) -> found "fees"
[helpdesk] tool #1: get_university_information({"topic":"examination"}) -> success: {"found":true,"topic":"examination","information":"End-term examinations begin on December 15."}
[helpdesk] tool #2: get_university_information({"topic":"fees"}) -> success: {"found":true,"topic":"fees","information":"The semester fee payment deadline is December 5."}
```

## 6. What is the hostel Wi-Fi password?

**Expected:** Information unavailable

**Request:** `POST /helpdesk/chat`

```json
{
  "prompt": "What is the hostel Wi-Fi password?"
}
```

**Response:** HTTP 200

```json
{
  "response": "The hostel Wi-Fi password isn’t available in the helpdesk records. Please contact the university administration for access details."
}
```

**Server terminal log**

```text
[tool] get_university_information({"topic":"hostel Wi-Fi password"}) -> not found
[helpdesk] tool #1: get_university_information({"topic":"hostel Wi-Fi password"}) -> success: {"found":false,"topic":"hostel wi-fi password","message":"No university information is available for \"hostel wi-fi password\".","availableTopics":["attendance"…
```

## 7. Am I guaranteed a scholarship with 9.2 CGPA?

**Expected:** Eligible to apply, not guaranteed

**Request:** `POST /helpdesk/chat`

```json
{
  "prompt": "Am I guaranteed a scholarship with 9.2 CGPA?"
}
```

**Response:** HTTP 200

```json
{
  "response": "No. Your 9.2 CGPA makes you eligible to apply for a merit scholarship, but it does not guarantee you’ll receive one."
}
```

**Server terminal log**

```text
[tool] get_university_information({"topic":"scholarship"}) -> found "scholarship"
[helpdesk] tool #1: get_university_information({"topic":"scholarship"}) -> success: {"found":true,"topic":"scholarship","information":"Students with a CGPA above 9 are eligible to apply for a merit scholarship."}
```

## 8. Late assignment by 2 days

**Expected:** 10% per day penalty from records

**Request:** `POST /helpdesk/chat`

```json
{
  "prompt": "If I submit my assignment 2 days late, what happens?"
}
```

**Response:** HTTP 200

```json
{
  "response": "If you submit your assignment 2 days late, the 10% per day penalty adds up to 20%."
}
```

**Server terminal log**

```text
[tool] get_university_information({"topic":"assignments"}) -> found "assignments"
[helpdesk] tool #1: get_university_information({"topic":"assignments"}) -> success: {"found":true,"topic":"assignments","information":"Late submissions carry a penalty of 10% per day."}
```

## 9. Empty prompt

**Expected:** HTTP 400

**Request:** `POST /helpdesk/chat`

```json
{
  "prompt": "   "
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
