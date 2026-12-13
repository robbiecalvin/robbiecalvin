# Building & Launching Your First Application

AI UNLOCKED / APPLEVATE / C06 L10 / 6–10 hours

## Product foundations

### Product ideation and validation

Choose a narrow problem for a specific audience. For example, a freelancer needs to record business expenses and review monthly totals. Interview three potential users or conduct a clearly labeled simulated discovery exercise. Record evidence, assumptions and alternatives separately. Define success as a user completing a useful task, not the number of screens generated.

### Minimum viable product

Specify the smallest useful release: sign in, create, edit and delete an expense, filter by month and see an accurate total. Exclude bank connections, tax advice and payment processing. Write acceptance criteria such as: given two expenses of 1250 and 375 cents, the monthly total displays $16.25. Prioritize must-have features before optional polish.

### Technical specification and architecture

Draw browser, API, authentication and database boundaries. Define an expense record with unique ID, owner ID, date, category, description and positive integer amount in cents. Document constraints, error states and ownership rules. Choose a stack you can maintain; the previous lessons provide a browser frontend and managed relational backend. Record tradeoffs and dependencies.

## Implementation

### Interface design

Sketch the sign-in, dashboard, expense form and empty state. Use consistent spacing, readable labels, visible focus and accessible error messages. Test at 320, 768 and 1280 CSS pixels and at 200 percent zoom. Ensure every operation works by keyboard. Confirm destructive actions and provide a clear recovery path.

### Frontend implementation

Separate state, rendering and data access into small modules. Use integer cents for calculations and format currency only for display. Render untrusted descriptions as text. Provide loading, empty, success and error states. Disable duplicate submissions while saving; do not display success until the backend confirms the operation. Test date boundaries and failed requests.

### Backend and database integration

Create versioned migrations for the expense table, constraints and ownership policies. Use synthetic seed data and a separate test environment. Implement create, read, update and delete through an authenticated API. Validate data at the trusted boundary, not only in the browser. Handle network errors without discarding unsaved input. Verify totals after reload.

## Engineering verification

### Authentication and authorization

Authentication establishes identity; authorization decides which records that identity may access. Enforce owner-based policies for all four CRUD operations, including checks on new and updated rows. Test with two synthetic accounts and an anonymous session. Never expose privileged credentials in the frontend. A hidden button is not an authorization control.

### AI-agent implementation workflow

Give the agent repository context, a scoped task, constraints and acceptance tests. Ask for a plan before changes, then implement one feature at a time. Require actual test output and a diff review. Example instruction: implement monthly filtering without changing authentication or schema; add boundary-date tests and report failures. Reject unrelated edits and unverified claims.

### Version control and automated testing

Create a baseline commit, use feature branches and review pull requests. Run unit tests for cents arithmetic, integration tests for database operations and end-to-end tests for sign-in and expense management. Add required CI checks where supported. Record the tested commit and distinguish passed, failed and skipped tests. Do not merge critical failures.

## Launch and assessment

### Deployment and security

Deploy to an isolated staging environment using synthetic data. Verify HTTPS, configuration, authorization, dependency risks and smoke tests. Keep secrets in trusted environments and inspect client bundles. Rehearse backup restoration and rollback. Public deployment requires approval and a safe configuration; a local rehearsal is acceptable if clearly labeled.

### Launch and maintenance

Prepare a short product demonstration, onboarding instructions, support contact process and known limitations. Establish monitoring, incident ownership and a maintenance schedule. Define a rollback trigger such as failed account isolation or incorrect totals. Collect feedback with consent and avoid sensitive data. Release only when critical gates pass; otherwise document a no-go decision.

### Capstone assessment

Submit the repository, specification, architecture diagram, working application or local rehearsal, test matrix, deployment evidence and a three-minute demonstration. Score out of 100: requirements 15, interface 15, functionality 20, backend and authorization 20, testing and version control 15, deployment and recovery 10, documentation 5. Award points proportionally to demonstrated criteria. Pass at 80; unresolved data exposure, exposed privileged secrets or incorrect totals block approval regardless of score. Remediate and resubmit.

## Practical assignments

### Discovery and specification

Deliver a one-page product brief, three user observations or labeled simulated findings, five must-have features, five acceptance criteria, a data schema and architecture diagram. Identify exclusions and risks.

### Build the application

Implement the expense tracker with sign-in, CRUD, monthly filtering and accurate totals. Include accessible loading, empty and error states. Use synthetic records and versioned migrations. Submit source and screenshots of three viewport sizes.

### Agent workflow and verification

Create repository instructions, implement features on branches and review diffs. Test two accounts, anonymous access, invalid amounts, month boundaries, duplicate submissions, reload persistence, network failure and keyboard use. Record expected and actual results with commit IDs.

### Release rehearsal

Deploy to staging or document a local rehearsal. Verify configuration, HTTPS where hosted, smoke tests, secret protection and backup restoration. Record rollback steps, known risks and a go/no-go decision. Do not incur costs without approval.

### Portfolio and assessment

Submit README, setup instructions, test evidence, architecture, release notes and a three-minute demonstration. Apply the 100-point rubric, identify missing evidence and fix critical blockers before submission.

### Reflection

Which assumption changed during development? What evidence supports your release decision, and what remains untested?

## Knowledge check

### 1. What defines an MVP?

A. Smallest useful validated feature set   B. Every possible feature   C. A logo   D. A large codebase

### 2. Which amount representation avoids floating-point currency rounding?

A. Formatted strings only   B. Integer cents   C. Random decimals   D. CSS values

### 3. Where must ownership be enforced?

A. Button visibility   B. Page title   C. Trusted backend or database policies   D. README

### 4. What should an agent report after implementation?

A. Only confidence   B. Only screenshots   C. A promise   D. Actual test results and changes

### 5. What verifies isolation?

A. Two synthetic accounts attempting cross-account access   B. A single login   C. A color audit   D. A public URL

### 6. What should happen when a save fails?

A. Show success   B. Preserve input and report failure   C. Delete all records   D. Ignore the response

### 7. What identifies the tested release?

A. Logo   B. Domain alone   C. Commit identifier   D. Developer name

### 8. When should launch be blocked?

A. A minor typo   B. An optional feature missing   C. A new color scheme   D. Unresolved data exposure

### 9. What proves recovery capability?

A. Successful isolated restore rehearsal   B. Backup filename   C. A green icon   D. A screenshot of a folder

### 10. What is acceptable without hosting access?

A. Invent a deployment URL   B. Clearly labeled local rehearsal   C. Claim production launch   D. Skip all tests

