# Building Interactive Web Applications

AI UNLOCKED / APPLEVATE / C06 • L05 / 120–150 minutes

## 01 | Websites versus web applications

A website primarily communicates information; a web application supports tasks and changes data. Build a local expense tracker that lets a user add, edit and delete transactions, filter by category and calculate totals. Define the boundary: this is a single-browser learning prototype, not a banking service. Use fictional transactions only.

## 02 | Architecture and planning

Separate the interface, application logic and persistence. Use index.html for semantic markup, styles.css for presentation and app.js for behavior. Model a transaction with id, description, category, date and amountCents. Specify acceptance criteria before asking AI to generate code: adding a valid expense updates the list and total, and refreshing preserves it.

## 03 | JavaScript application logic

Keep calculations separate from DOM updates. A pure function such as total = items.reduce((sum, item) => sum + item.amountCents, 0) produces the same result for the same input. Store currency as integer cents rather than repeatedly adding decimal dollar amounts. Validate safe integer ranges and format output with Intl.NumberFormat using CAD currency.

## 04 | Application state

Maintain one authoritative array of transactions and a separate filter value. Derive the visible list and totals from that state rather than reading values back from the screen. For an edit, construct a new array using map and replace the matching ID. Keep the original state until persistence succeeds. Decide explicitly whether a summary reflects all records or only filtered records.

## 05 | Dynamic rendering

Render the list from state after every successful change. Create elements with document.createElement and assign user-entered descriptions through textContent, not innerHTML. Provide an empty-state message and a clearly labeled total. Attach event handlers once or use event delegation; repeated rendering should not multiply listeners. Keep keyboard focus predictable after edits.

## 06 | Forms and validation

Use labeled required inputs, a category select and a date input. Accept positive amounts with at most two decimal places; reject blank, negative, nonnumeric and excessive values. Convert a validated decimal string into integer cents by splitting at the decimal point and padding the fractional part. Display actionable errors next to fields and preserve input when validation fails.

## 07 | CRUD operations

Create adds a record with a unique ID, read displays existing records, update replaces the record with the same ID, and delete removes it. Use crypto.randomUUID where supported in a secure context such as localhost. Ask for confirmation before deletion or offer undo. Never identify records by their visible row number because filtering and sorting can change it.

## 08 | Browser storage

localStorage stores strings per origin. Serialize an array with JSON.stringify and parse it with JSON.parse inside try/catch. Validate loaded records against the expected schema. Handle missing storage as an empty list, but do not silently overwrite corrupted data. Storage may be blocked, cleared or exhausted; it is not encrypted, synchronized or a reliable backup. Do not store sensitive financial information.

## 09 | Search, filtering and sorting

Filter by category and normalized description, then sort a copy of the filtered array by date or amount. Use [...items].sort(...) to avoid mutating the original array. ISO date strings in YYYY-MM-DD format can be compared lexically. Label the displayed total as filtered or overall. Test combined filters and a zero-result search.

## 10 | Error handling and recovery

Wrap storage reads and writes in try/catch. On write failure, keep the previous saved state, retain the form values and tell the user that the change was not saved. Provide a deliberate reset action with confirmation and an export option for valid data. Avoid logging private information. A successful message must reflect an actual successful operation.

## 11 | Functional testing

Create a table of input, expected result, actual result and pass/fail. Test 12.34 plus 0.66 equals 13.00, invalid input, edit, delete, refresh, combined filters, empty results, malformed storage and failed writes. Test a description containing HTML markup and verify it appears as literal text. Ask AI to propose edge cases, then execute them yourself.

## 12 | Complete application

Build incrementally: static form, validated create, rendering, totals, edit/delete, persistence, filters and recovery. Prompt AI with the existing files, one scoped change and acceptance tests. Review the diff before accepting it. Run through localhost using a local development server. Deliver source, README, test evidence and known limitations; do not describe a local prototype as production-ready.

## Practical exercises

Complete all five assignments using fictional data.

## Plan the application

Draw the data flow and define the transaction schema. Write six measurable acceptance criteria, including refresh persistence and correct cents arithmetic.

## Implement CRUD

Create the three project files. Add two fictional expenses of CAD 12.34 and 0.66, verify 13.00, edit the first to 10.34 and verify 11.00, then delete the second and verify 10.34.

## Persistence and filters

Persist validated records in localStorage. Refresh and verify IDs and totals remain unchanged. Add category and description filters and amount sorting; label filtered totals explicitly.

## Failure and accessibility tests

Execute the nine scenarios in section 11. Add keyboard-only navigation and a simulated storage write failure. Record expected and actual results and fix failures before submission.

## Professional handoff

Submit source files, screenshots, README with local startup instructions, test matrix and a limitation statement. Include an AI prompt and reviewed diff. Explain why sensitive data and multi-user accounts require a different architecture.

## Reflection

Which state changes are reversible? What happens when storage fails? Identify one limitation and one improvement.

## Knowledge check

Choose one answer per question. Passing score: 8/10.

## 1. What should be the authoritative source of transaction data?

A. The visible table
B. The application state
C. The CSS file
D. The browser title

## 2. Why store currency in integer cents?

A. To reduce floating-point rounding problems
B. To encrypt it
C. To avoid validation
D. To increase storage

## 3. Which method safely displays an untrusted description as text?

A. innerHTML
B. eval
C. document.write
D. textContent

## 4. What does CRUD stand for?

A. Copy read undo deploy
B. Create render upload download
C. Create read update delete
D. Cache reset update debug

## 5. What should identify a transaction?

A. A stable unique ID
B. Its visible row number
C. Its category
D. Its amount

## 6. What is localStorage designed to store?

A. Encrypted bank records
B. Strings scoped to an origin
C. Shared server tables
D. Executable functions

## 7. What should happen when saving fails?

A. Show success
B. Delete all records
C. Keep prior state and report failure
D. Reload repeatedly

## 8. How can sorting avoid changing the original array?

A. Sort the DOM
B. Use eval
C. Remove IDs
D. Sort a copy

## 9. Which test verifies persistence?

A. Change the font
B. Refresh after saving and compare records
C. Open a new unrelated site
D. Count CSS rules

## 10. What is required before claiming the prototype is production-ready?

A. A polished logo
B. More AI prompts
C. Appropriate security, reliability and deployment review
D. A larger font