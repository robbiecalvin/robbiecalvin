# Databases, APIs & Backend Development

AI UNLOCKED / APPLEVATE / C06 • L06 / 120–180 minutes

## 01 | Backend architecture

A backend enforces business rules, authenticates requests and persists data. The browser is an untrusted client: anyone can modify its JavaScript or send requests directly. In this lesson, extend the expense tracker from Lesson 05 using a hosted PostgreSQL database and authenticated API. Use fictional records and a disposable development project.

## 02 | Database models

Relational databases organize records into tables with typed columns and constraints. Document databases store document-shaped records and may suit flexible data structures. Neither model automatically guarantees security. For expenses, a relational table is a natural fit because each record belongs to a user and has a date, category and amount.

## 03 | Schemas and relationships

Design expenses with id UUID primary key, user_id UUID referencing the authentication user, description text, category text, spent_on date and amount_cents integer. Require non-null values and constrain amount_cents to a positive bounded range. A foreign key protects referential integrity; it does not establish permission to read the row. Decide deletion and retention behavior explicitly.

## 04 | SQL fundamentals

SELECT retrieves rows, INSERT creates them, UPDATE changes them and DELETE removes them. For example, SELECT category, SUM(amount_cents) FROM expenses GROUP BY category aggregates visible records. Always scope updates and deletes by stable IDs and enforce ownership separately. Use parameterized queries or a trusted SDK rather than concatenating user input into SQL. Keep schema changes in versioned migrations.

## 05 | Understanding APIs

An API is a contract between software components. A request has a method, URL, headers and sometimes a body. A response has a status and may contain data. Define expected inputs, outputs and failures before implementation. Never assume a successful network connection means the operation succeeded; inspect the status and returned data.

## 06 | REST and HTTP

GET reads, POST typically creates, PATCH partially updates and DELETE removes resources. Common statuses include 200 success, 201 created, 400 invalid request, 401 unauthenticated, 403 forbidden and 500 server error. APIs may choose different status conventions. Do not automatically retry a non-idempotent creation request: it could create duplicate records.

## 07 | JSON and data exchange

JSON represents objects, arrays, strings, numbers, booleans and null. A sample expense payload is {"description":"Notebook","amount_cents":1250,"category":"Office","spent_on":"2026-01-10"}. Validate types, lengths and ranges on the trusted side. JSON parsing is not schema validation. Never include passwords, private tokens or unnecessary personal data in logs.

## 08 | Connecting frontend and backend

Use asynchronous requests with await and try/catch. Show a loading state, disable duplicate submissions and render only confirmed results. With fetch, check response.ok before parsing a success payload; with an SDK, inspect its error field. Keep the form values after failure and allow a deliberate retry. Refresh the list after successful mutations.

## 09 | Authentication and authorization

Authentication establishes identity; authorization determines what that identity can access. A signed-in user must not be able to read or modify another user’s expenses. Enforce ownership on every operation at the database or trusted server. Test with two separate accounts, including direct requests using the other account’s record ID. Hiding buttons is not authorization.

## 10 | Backend as a service

Supabase combines PostgreSQL, authentication and generated APIs. Create a development project, enable email authentication and use the official client SDK. The project URL and publishable client key can be used in the browser with properly configured row-level security. Never expose a secret or service-role key. Check current provider documentation for setup and SDK syntax before implementation.

## 11 | Database security and recovery

Enable row-level security on expenses. For authenticated users, SELECT and DELETE policies need USING (auth.uid() = user_id); INSERT needs WITH CHECK (auth.uid() = user_id); UPDATE needs both USING and WITH CHECK. Grant only necessary privileges. Use constraints for data integrity. Test anonymous access and ownership changes. Report failures without leaking credentials; keep migrations and a documented recovery plan.

## 12 | Full-stack application

Implement sign-in, session restoration, sign-out, list, create, edit and delete in small increments. Derive totals from authorized records in integer cents. Clear private UI state on sign-out. Use AI to review the schema and propose tests, then execute them against the development project. Submit migrations, source, setup instructions and evidence; do not claim production readiness from a successful demo.

## Practical exercises

Complete all five assignments using fictional data.

## Design the schema

Draw the browser, authentication, API and database data flow. Write a migration for expenses with required columns, primary and foreign keys, positive bounded cents and row-level security. Document all four ownership policies.

## Implement authentication

Create two test accounts in a disposable project. Implement sign-in, sign-out and session restoration. Confirm that anonymous users cannot read or write expenses. Never use real financial data or commit secrets.

## Connect CRUD

Connect the previous expense tracker to the authenticated API. Create expenses of 12.34 and 0.66 CAD, verify 13.00, edit the first to 10.34, verify 11.00, delete the second and verify 10.34. Refresh and sign in again to verify persistence.

## Test isolation and failures

As account B attempt to read, update and delete account A’s record by ID and insert a record owned by A. Verify no unauthorized data is returned or changed. Test invalid amounts, expired sessions, offline requests and duplicate submissions. Record actual results.

## Deliver the project

Submit source, SQL migrations, setup README, architecture diagram and test matrix. Include a redacted configuration example, known limitations and a reviewed AI-generated diff. Document cleanup of test accounts and records.

## Reflection

Where is ownership enforced? What happens when a request fails? Identify one remaining security risk.

## Knowledge check

Choose one answer per question. Passing score: 8/10.

## 1. Where must ownership be enforced?

A. CSS
B. Trusted backend or database
C. Browser title
D. Hidden buttons

## 2. What identifies a record uniquely?

A. Primary key
B. Category
C. Date
D. Description

## 3. Which SQL operation reads rows?

A. DELETE
B. UPDATE
C. INSERT
D. SELECT

## 4. Which HTTP method typically partially updates a resource?

A. GET
B. POST
C. PATCH
D. HEAD

## 5. What does authentication establish?

A. Identity
B. Database capacity
C. CSS layout
D. Ownership of every record

## 6. Which key must never appear in browser code?

A. Publishable client key
B. Service-role secret key
C. Public project URL
D. Record UUID

## 7. What does JSON parsing prove?

A. Ownership
B. Valid business rules
C. Syntactically valid JSON
D. Successful database write

## 8. Which policy condition checks new inserted ownership?

A. ORDER BY
B. LIMIT
C. GROUP BY
D. WITH CHECK

## 9. How should isolation be tested?

A. Change colors
B. Use two accounts and direct record requests
C. Count tables
D. Test only the owner

## 10. What should happen after a failed save?

A. Display success
B. Clear all inputs
C. Report failure and retain input
D. Disable authentication