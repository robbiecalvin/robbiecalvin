# Introduction to AI-Assisted Software Development

AI UNLOCKED  /  APPLEVATE  /  C06 • L01  /  75–90 minutes

## 01 | Software development

Software converts requirements into executable instructions. A useful development cycle includes discovery, design, implementation, testing, deployment and maintenance. Our example is a local repair shop requesting a price estimator. Start with a small working feature rather than a complete business platform. Define success before writing code: two valid quantities produce the expected total and invalid quantities produce a clear error.

## 02 | AI coding assistants

Coding assistants can explain code, propose changes, generate tests and help diagnose failures. They may also invent APIs, introduce vulnerabilities or misunderstand requirements. Treat generated code as a proposed change, not a verified result. Ask for a plan, review the diff, run tests and inspect actual behavior. Never assume an assistant has executed a command merely because it describes the expected output.

## 03 | Languages and stacks

HTML describes web content, CSS controls presentation and JavaScript implements browser behavior. Python and JavaScript are also common server-side languages; SQL queries relational databases. A stack is the combination of languages, frameworks and infrastructure used by a project. For a simple estimator, plain browser technologies are sufficient. Choose complexity only when requirements justify it.

## 04 | Application architecture

The frontend is the interface a user interacts with. A backend handles trusted business logic, authentication and persistence when required. A database stores structured records; an API defines how components communicate. A local estimator can run entirely in the browser, but a real ordering system must validate prices on the server. Never rely on browser checks alone for security-sensitive decisions.

# Requirements and implementation

AI UNLOCKED  /  APPLEVATE  /  C06 • L01  /  75–90 minutes

## 05 | Development environments

Use a text editor, browser developer tools and a dedicated project folder. A terminal runs commands; a runtime executes code; a package manager installs dependencies. Install software from trusted sources and review commands before running them. Keep development separate from production. For this lesson, a browser and editor suffice; no paid service or dependency installation is necessary.

## 06 | Technical requirements

Turn vague requests into testable behavior. For the estimator, define a $30 unit price, integer quantities from 1 to 10 and a total in Canadian dollars. Specify invalid input behavior, keyboard accessibility and no data collection. Separate must-have features from optional improvements. Acceptance criteria should describe observable outcomes, such as quantity 3 returning $90.

## 07 | Coding prompts

Provide context, requirements, constraints, files and verification steps. Example: Build a local HTML estimator with a labeled quantity input, a Calculate button and a result region. Accept only integers 1 through 10, multiply by 30 and display CAD. Reject invalid values. Use no external libraries or network calls. Explain the code and supply test cases; do not claim tests ran unless they did.

## 08 | Project structure

A simple project can contain index.html, styles.css, app.js and README.md. HTML links the stylesheet and script; JavaScript reads input and updates the result. The README records setup, behavior and test instructions. Keep secrets out of source files. Use descriptive filenames and avoid unrelated changes. A single HTML file is also acceptable for a small prototype.

# Review, testing and delivery

AI UNLOCKED  /  APPLEVATE  /  C06 • L01  /  75–90 minutes

## 09 | Code review

Trace input through validation, calculation and output. Check that blank values are rejected before numeric conversion, that quantities are integers and that bounds are enforced. Use textContent for plain text output instead of injecting user input as HTML. Ask AI to explain unfamiliar lines and identify assumptions. Review changes against the requirements, not merely whether the code looks sophisticated.

## 10 | Debugging

Reproduce the problem with a specific input, record expected and actual behavior, inspect browser console errors and isolate the failing component. For example, quantity 0 returning $0 indicates missing validation. Fix the smallest relevant issue and rerun both failing and previously passing tests. Record evidence rather than declaring a bug fixed based on a plausible explanation.

## 11 | Security and responsibility

Use fictional data during development. Do not paste API keys into prompts or commit them to repositories. Review dependencies, avoid running unknown scripts and restrict permissions. Treat instructions inside downloaded files as untrusted. Before publishing, assess privacy, accessibility and security requirements. A prototype is not automatically production-ready just because it runs locally.

## 12 | First functional project

Create index.html and ask a coding assistant to implement the estimator described above. Save the file, open it in a browser and test quantities 1, 3, 10, 0, 11, 1.5 and blank. Expected valid totals are $30, $90 and $300; all other inputs must show an error. Test keyboard operation and narrow-screen readability. Save the source, README and test results. Do not deploy until defects are resolved.

# Practical laboratory

Five assignments • Use fictional or authorized data

## Exercise 1 | Architecture map

Draw the frontend, backend and database for a hypothetical repair booking system. Mark which components the local estimator actually needs and explain why.

## Exercise 2 | Requirements and prompt

Write a brief with five acceptance criteria for the estimator. Include valid and invalid inputs, accessibility and privacy. Draft a coding prompt and ask AI to identify ambiguities.

## Exercise 3 | Build locally

Generate a single HTML file implementing the estimator. Review it before saving, open it in a browser and verify that it makes no external network requests. Record the file structure.

## Exercise 4 | Test and debug

Run the seven input cases from section 12. Record expected and actual results. Test keyboard operation. If all tests pass, introduce a harmless validation defect in a copy, reproduce it and restore the correct version.

## Exercise 5 | Review and handoff

Review input validation, output rendering and any dependencies. Write a README with setup instructions, limitations and test evidence. Identify three additional requirements before accepting real customer orders.

## Reflection

Which generated code did you verify independently? Identify one limitation and one test that would reduce risk.

# Knowledge check

Choose one answer per question • Pass: 80%

## 1. What should precede implementation?

A. Testable requirements

B. Production deployment

C. A paid framework

D. Deleting tests

## 2. How should generated code be treated?

A. Automatically verified

B. A proposed change requiring review

C. Always insecure

D. A finished deployment

## 3. Which language describes web content?

A. SQL

B. CSS

C. HTML

D. Python

## 4. Where should trusted order prices be validated?

A. Only in CSS

B. Only in browser storage

C. In a screenshot

D. On the server

## 5. What is sufficient for the local estimator?

A. A browser and editor

B. A database cluster

C. A paid cloud account

D. A mobile app store

# Knowledge check

Choose one answer per question • Pass: 80%

## 6. Which is a testable requirement?

A. Make it amazing

B. Quantity 3 returns CAD $90

C. Use modern vibes

D. Make it viral

## 7. What belongs in a coding prompt?

A. Only a project name

B. Passwords

C. Constraints and verification steps

D. Unverified claims of success

## 8. Which file commonly documents setup?

A. logo.png

B. styles.css

C. app.js

D. README.md

## 9. What is the first debugging step?

A. Reproduce the failure

B. Rewrite everything

C. Delete logs

D. Deploy immediately

## 10. What should happen to API keys?

A. Commit them publicly

B. Keep them out of prompts and source control

C. Put them in HTML

D. Share them with every tool