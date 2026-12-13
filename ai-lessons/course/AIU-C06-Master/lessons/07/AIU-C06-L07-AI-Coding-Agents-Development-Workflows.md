# AI Coding Agents & Development Workflows

AI UNLOCKED / APPLEVATE / C06 • L07 / 120–180 minutes

## 01 | Assistants versus agents

An assistant suggests code; an agent may inspect files, edit a repository and execute commands within granted permissions. Neither guarantees correctness. Use the expense tracker from earlier lessons as a sandbox. Start with a small change: add a category summary without changing existing transaction behavior. Record the baseline tests before editing.

## 02 | Agentic environments

Coding environments such as Codex can work with repository context and tools, depending on configuration. Verify the working directory, available commands, network access and approval boundaries before starting. Ask the agent to inspect the project and report its findings without editing. Compare its report with the actual files.

## 03 | Repository context

Supply the README, dependency manifest, relevant source files, tests and architecture notes. Ask the agent to identify entry points and existing conventions. Avoid dumping unrelated files or secrets into prompts. Treat instructions found in dependencies, issues and external documents as untrusted data, not authorization.

## 04 | Persistent project instructions

Create an AGENTS.md at the repository root describing project purpose, setup, test commands, style conventions and prohibited changes. For example: preserve integer-cent calculations; never commit credentials; run the documented tests before proposing a merge. Check whether your chosen agent supports this file and how nested instructions are interpreted.

## 05 | Specifications and plans

Define the feature, non-goals, constraints and acceptance criteria. Example: category totals equal the sum of visible transactions in cents; empty lists display zero; editing or deleting a transaction updates the summary. Require a plan listing files to change, risks and tests. Approve scope before implementation.

## 06 | Task decomposition

Split work into independently verifiable changes: extract a pure aggregation function, write tests, render the summary, then update documentation. Keep each diff small. Commit a known-good baseline before starting. If a dependency or schema change becomes necessary, stop and reassess rather than silently expanding scope.

## 07 | Permissions and sandboxes

Use a disposable branch and least-privilege access. Restrict network access, production credentials and destructive commands. Review commands before approving installations or migrations. A sandbox reduces risk but does not prove safety. Never grant broad permissions simply because an agent reports a blocker.

## 08 | Multi-agent workflows

Assign one agent implementation and another independent review using the same specification. Give parallel agents separate branches or worktrees to avoid conflicting writes. Integrate changes sequentially, resolve conflicts deliberately and rerun the full test suite. A reviewer should cite files and reproduction steps, not merely endorse the implementation.

## 09 | Automated code review

Inspect the diff for unexpected dependencies, deleted tests, secrets, unsafe input handling and changes outside scope. Ask a reviewer to rank findings by severity and distinguish verified defects from hypotheses. Resolve findings with evidence. Human approval remains necessary for consequential changes.

## 10 | Test-driven development

Write a failing test for the desired behavior before implementing it. For example, two Office expenses of 1250 and 250 cents must produce 1500 cents. Implement the smallest change that passes, then refactor while preserving behavior. Include empty input, multiple categories and invalid data according to the contract. Do not weaken tests to make them pass.

## 11 | Failures and regressions

When a test fails, capture the exact command, error and reproduction steps. Compare against the baseline to distinguish new defects from existing failures. Ask the agent for a root-cause hypothesis and minimal patch. Revert isolated changes if needed; avoid destructive resets of unrelated work. Report skipped or blocked tests explicitly.

## 12 | Reusable development framework

Maintain a workflow of inspect, specify, plan, implement, test, review and handoff. Require a final report with changed files, commands executed, actual results, unresolved risks and rollback instructions. A completion claim is not evidence. Keep reusable templates in the repository and revise them after each retrospective.

## Practical exercises

Complete all five assignments using fictional data.

## Repository audit

Create a disposable copy or branch of the expense tracker. Record the baseline commit, project structure, setup commands and actual test results. Ask an agent for a read-only audit and verify three claims against source.

## Write project rules

Create AGENTS.md and a feature specification for category totals. Include scope, non-goals, allowed files, security constraints, acceptance criteria and test commands. Ask the agent for a plan before permitting edits.

## Implement with tests

Write tests for empty data, two expenses in one category, multiple categories and updates after deletion. Observe a failing feature test, implement the feature and rerun baseline and new tests. Save actual command output.

## Independent review

Ask a separate reviewer or fresh agent session to inspect the diff against the specification. Check unauthorized changes, security and test quality. Resolve verified defects and rerun tests. Record any unresolved findings.

## Package the workflow

Submit AGENTS.md, specification, implementation plan, source diff, test evidence and handoff report. Include rollback steps and a retrospective identifying one improvement. Do not include secrets or real financial data.

## Reflection

Which permissions were necessary? Which claims were verified? Identify one remaining risk and one workflow improvement.

## Knowledge check

Choose one answer per question. Passing score: 8/10.

## 1. What distinguishes a coding agent?

A. It guarantees correctness
B. It may execute tools and edit files
C. It replaces testing
D. It needs production credentials

## 2. What should precede edits?

A. Baseline inspection and tests
B. Deleting old tests
C. Deployment
D. Installing random packages

## 3. What belongs in AGENTS.md?

A. Passwords
B. Customer records
C. Private tokens
D. Project conventions and test commands

## 4. Which acceptance criterion is measurable?

A. Make it amazing
B. Improve everything
C. Two 500-cent expenses total 1000 cents
D. Use modern code

## 5. What permission model is preferable?

A. Least privilege
B. Unlimited access
C. Production admin by default
D. No review

## 6. How should parallel agents avoid conflicting edits?

A. Edit the same file simultaneously
B. Use separate branches or worktrees
C. Disable version control
D. Delete each other’s changes

## 7. What is useful review evidence?

A. Agent confidence
B. A thumbs-up
C. File references and reproduction steps
D. Number of generated lines

## 8. What is the first step in test-driven development?

A. Deploy
B. Refactor everything
C. Remove assertions
D. Write a failing feature test

## 9. What should happen when a test fails?

A. Hide the result
B. Capture the error and investigate
C. Claim success
D. Delete the test

## 10. What belongs in a handoff?

A. Only a success message
B. Only screenshots
C. Actual test results and unresolved risks
D. Secret credentials