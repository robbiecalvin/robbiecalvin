# GitHub, Version Control & Collaboration

AI UNLOCKED / APPLEVATE / C06 • L08 / 120–180 minutes

## 01 | Git and GitHub

Git records snapshots of tracked files locally. GitHub hosts repositories and supports collaboration, review and automation. A commit is not automatically uploaded. Use git status to inspect your working tree and git log --oneline to inspect history. Work on a disposable copy of the expense tracker with fictional data.

## 02 | Create and clone repositories

Install Git and configure your author name and email. For a new local project, run git init -b main. For an existing remote, use git clone followed by its repository URL instead. Add a .gitignore covering .env, node_modules and generated files before staging. Never commit credentials; ignoring a file does not remove it from existing history.

## 03 | Commits and messages

Use git diff to inspect unstaged changes, git add README.md to stage a specific file, and git diff --cached to inspect staged changes. Commit with git commit -m "docs: explain local setup". Keep each commit focused and explain its purpose. Push only after reviewing the changes and confirming the intended remote with git remote -v.

## 04 | Branching strategies

Start from an updated main branch using git switch main and git pull --ff-only. Create a feature branch with git switch -c feature/category-filter. Keep main stable and isolate unrelated work. Use git push -u origin feature/category-filter to publish the branch. Avoid sharing one working directory among simultaneous coding agents.

## 05 | Pull requests and review

Open a pull request targeting main. Describe the problem, scope, acceptance criteria, test results and risks. Review the actual diff, not just the summary. Check that unrelated files and tests were not removed. Resolve review comments and rerun checks before merging. A green check is evidence of a specific test, not proof of total correctness.

## 06 | Merging and conflicts

A conflict occurs when Git cannot reconcile changes automatically. On your feature branch, fetch the remote and merge origin/main. Inspect git status, edit conflict markers to preserve intended behavior, stage resolved files and commit. Run tests before pushing. Use git merge --abort if you need to abandon an in-progress merge. Avoid force pushes and destructive resets on shared branches.

## 07 | Issues and project management

Write issues with a problem statement, expected behavior, reproduction steps and acceptance criteria. Label defects, features and documentation tasks. Link the issue to its pull request using the appropriate issue reference. Keep one issue focused on one outcome. Do not include private customer data or tokens in issue screenshots.

## 08 | README and documentation

A README should explain the project, prerequisites, installation, configuration, test commands and limitations. Provide .env.example with variable names and dummy values only. Add CONTRIBUTING.md for branch naming, review and testing expectations. Document the license only after confirming ownership and dependency obligations.

## 09 | GitHub Actions and CI/CD

Continuous integration runs checks on proposed changes; continuous delivery prepares validated changes for release. For a Node project with a committed lockfile and test script, create .github/workflows/ci.yml with pull_request and push triggers, read-only contents permission, checkout and Node setup steps, npm ci and npm test. Pin reviewed action versions or commit SHAs. Never expose secrets to untrusted pull request code.

## 10 | Repository security

Protect main with required checks and review where repository settings and plan allow. Restrict write access and use least-privilege workflow tokens. Enable available secret scanning and dependency alerts. If a credential is committed, revoke or rotate it immediately; deleting the file alone does not invalidate the credential. Keep production deployment credentials separate.

## 11 | Releases and semantic versioning

For a stable public API, semantic versioning uses MAJOR.MINOR.PATCH for incompatible changes, compatible features and compatible fixes. Before release, verify the target commit and tests, write release notes and create an annotated tag such as git tag -a v1.0.0 -m "Initial release". Push the specific tag with git push origin v1.0.0. A tag is not a deployment.

## 12 | Collaborative workflow

Use an issue, feature branch, focused commits, pull request, automated checks, review, merge and release. Ask AI to report changed files and actual test output. For a defective merged change, consider git revert on a new branch and review the resulting patch; reverting a merge requires extra care. Preserve history and record rollback steps.

## Practical exercises

Complete all five assignments using fictional data.

## Initialize a repository

Create a private practice repository or local-only sandbox. Add README, .gitignore and fictional sample data. Inspect staged changes, commit a baseline and record its hash. If using GitHub, verify the remote before pushing.

## Branch and review

Create an issue for category filtering. Implement on a feature branch, write at least three tests, commit and open a pull request. Record review findings and actual test results. Use a local diff review if remote access is unavailable.

## Resolve a conflict

In a disposable repository, edit the same README line differently on two branches. Merge, inspect conflict markers, resolve both intended changes, stage and commit. Verify no markers remain and run tests. Record the commands.

## Automate checks

For a Node-based test project, create a CI workflow with checkout, setup, npm ci and npm test. Commit a lockfile and ensure npm test exists. Demonstrate a failing check and then a passing check without weakening assertions. If hosted CI is unavailable, record local results and mark hosted verification pending.

## Release and handoff

Submit repository URL or local archive, issue, pull request or review record, CI configuration, test evidence, contribution guide and release notes. Tag the verified commit and document rollback. Do not publish secrets or real financial data.

## Reflection

Which changes are reversible? What evidence supports your release? Identify one remaining risk.

## Knowledge check

Choose one answer per question. Passing score: 8/10.

## 1. What does Git track?

A. Only remote files
B. Versioned snapshots of tracked files
C. Passwords automatically
D. Hosting invoices

## 2. Which command inspects staged changes?

A. git push
B. git clone
C. git diff --cached
D. git init

## 3. Why create a feature branch?

A. To isolate changes
B. To delete history
C. To bypass tests
D. To publish secrets

## 4. What should a pull request contain?

A. Only a title
B. Production tokens
C. Unrelated edits
D. Scope and test evidence

## 5. What should you do with conflict markers?

A. Commit them blindly
B. Resolve intended changes and test
C. Delete the repository
D. Force push main

## 6. What is an issue acceptance criterion?

A. A measurable expected outcome
B. A password
C. A random branch name
D. A screenshot alone

## 7. What does CI do?

A. Guarantees no bugs
B. Replaces review
C. Runs configured checks
D. Automatically fixes every defect

## 8. What if a secret was committed?

A. Ignore it
B. Rename it
C. Make the repo private only
D. Revoke or rotate it immediately

## 9. Which stable API change warrants a major version?

A. Typo fix
B. Incompatible API change
C. Compatible patch
D. README update

## 10. What is a tag?

A. A reference to a commit
B. A deployed server
C. A test result
D. A secret