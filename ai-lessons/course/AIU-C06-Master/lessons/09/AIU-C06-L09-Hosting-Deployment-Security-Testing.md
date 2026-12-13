# Hosting, Deployment, Security & Testing

AI UNLOCKED / APPLEVATE / C06 L09 / 120–180 minutes

## Deployment foundations

### Hosting infrastructure

A host serves your application over a network. A browser resolves a domain, connects over HTTPS and requests assets or API responses. A static host serves built files; an application server executes backend code. Your expense tracker can use static frontend hosting with a managed database API. Draw the request path and identify who operates each component. Hosting availability does not establish database availability.

### Domains, DNS and TLS

DNS maps names to destinations. A records point to IPv4 addresses; AAAA records point to IPv6 addresses; CNAME records alias names. Use the exact records supplied by your host, preserving unrelated mail records. TLS encrypts traffic and authenticates the server through certificates. Verify the certificate, HTTPS redirect and custom domain after DNS changes. DNS caches may delay changes; avoid repeatedly changing records while diagnosing propagation.

### Static versus dynamic hosting

Static hosting suits HTML, CSS, JavaScript and compiled frontend assets. Dynamic hosting runs server code for private API calls, server-side rendering or background work. A static frontend can still call a remote backend. Never place private credentials in browser bundles. For the expense tracker, keep database authorization enforced on the backend even if the frontend hides controls.

## Infrastructure and configuration

### Choosing a platform

Cloudflare Pages is an example of static frontend hosting; Render offers static sites and server workloads. Compare supported runtimes, build commands, output directories, region, bandwidth, logs, pricing and rollback support. Verify current provider documentation before selecting a plan. Use a disposable project and a provider subdomain first. Do not purchase a domain or enable paid resources without approval.

### Configuration and secrets

Environment variables separate configuration from source code. A browser-visible configuration value is public even when supplied as a build-time variable. Store privileged credentials only in trusted server environments or secret stores. Commit an .env.example with dummy values, ignore real .env files, and inspect the generated bundle and Git history. Rotate exposed credentials immediately; removing them from a commit is insufficient.

### Environment separation

Development is for local experimentation; staging is for release rehearsal; production serves actual users. Use separate databases, credentials and configuration for each. Seed staging with synthetic records rather than copying private user data. Record the commit identifier, environment and configuration version for each deployment. Test migrations against staging before approving production changes.

## Engineering safeguards

### Automated deployment pipelines

A pipeline checks out a known commit, installs locked dependencies, runs tests, builds artifacts and deploys only when required checks pass. Use least-privilege credentials and restrict production deployment to approved branches or environments. Run a post-deployment smoke test against the deployed URL. A failed smoke test should stop promotion and trigger investigation or rollback, not be silently ignored.

### Application security

Validate input on the server or enforce database constraints; client validation is only a convenience. Enforce authorization for every protected operation, including direct API calls. Render untrusted text safely using textContent rather than injecting HTML. Use parameterized queries, dependency checks and secure session handling. Test only systems you own or have permission to test. Never log passwords, access tokens or sensitive transaction details.

### Functional, integration and regression tests

Unit tests isolate calculations, integration tests verify connected components, and end-to-end tests exercise complete user journeys. Regression tests protect previously working behavior. Test the expense tracker with two fictional accounts, invalid amounts, expired sessions and a failed network request. Record expected and actual results, environment, commit and evidence. A skipped test is not a pass.

## Operations and release readiness

### Monitoring and logging

Monitor availability, response latency, error rates and failed requests. Start with a synthetic health check and an error log containing timestamps, request identifiers and sanitized error categories. Define an alert threshold and owner. A successful HTTP response alone does not prove the expense tracker can save records. Verify a representative user journey without collecting private data.

### Backups and recovery

A backup is useful only if restoration works. Define recovery point objective (maximum acceptable data loss) and recovery time objective (target restoration duration). Export synthetic data and restore it into an isolated environment. Keep a known-good release artifact and document rollback steps. Code rollback may not reverse a database migration; plan compatible migrations and recovery separately.

### Production readiness

Before release, verify the exact commit, HTTPS, authorization, accessibility, test results, environment isolation, monitoring and recovery. Document known defects and assign owners. Block launch for data exposure, broken authentication or incorrect financial calculations. Obtain approval before exposing a real service or incurring costs. Record a release decision with evidence and a rollback trigger.

## Practical assignments

### Infrastructure plan

Draw the expense tracker request path. Compare two hosting options using runtime, cost, region, secrets, logs and rollback. Select one and explain why. Deliver an architecture diagram and a configuration inventory without real secrets.

### Staging deployment

Deploy a disposable copy using a provider subdomain or a local rehearsal if no account is available. Record build command, output directory and commit. Verify HTTPS on hosted deployments, asset loading and API connectivity. Label local rehearsals accurately; do not claim public deployment.

### Security and test matrix

Create two synthetic accounts. Test sign-in, valid and invalid transactions, cross-account reads and writes, expired sessions, network failure, reload persistence and keyboard navigation. Record expected and actual outcomes and fix failures. Inspect browser bundles for privileged keys.

### Monitoring and recovery

Define a health check, alert owner, sanitized log format, recovery time and recovery point targets. Export synthetic records, restore them to a separate test database and compare record counts and totals. Rehearse rollback to a known-good build; document migration limitations.

### Release handoff

Prepare a release checklist with commit, deployment URL or rehearsal evidence, test results, known risks, configuration names, rollback steps and approval decision. Ask an AI reviewer to identify gaps; verify each finding yourself. Do not publish real financial data.

### Reflection

Which release gate would have prevented your most serious defect? Explain what your evidence proves and what remains untested.

## Knowledge check

### 1. What does DNS do?

A. Maps names to destinations   B. Encrypts database rows   C. Runs unit tests   D. Stores passwords

### 2. Where should a privileged database key live?

A. Public JavaScript   B. Trusted server secret store   C. README   D. Browser local storage

### 3. What is staging for?

A. Replacing backups   B. Serving all customers   C. Rehearsing releases in isolation   D. Publishing credentials

### 4. What should happen after a failed required CI check?

A. Mark it passed   B. Delete the test   C. Deploy anyway   D. Block promotion and investigate

### 5. Which test verifies account isolation?

A. Attempt access to another synthetic account record   B. Change font size   C. Check domain spelling   D. Count CSS files

### 6. Which technique safely renders plain untrusted text?

A. innerHTML with raw input   B. textContent   C. eval   D. A public admin key

### 7. What is a regression test?

A. A domain renewal   B. A billing report   C. A check for previously working behavior   D. A backup schedule

### 8. What should logs avoid?

A. Timestamps   B. Error categories   C. Request identifiers   D. Passwords and access tokens

### 9. What establishes backup usefulness?

A. Successful isolated restore   B. A filename   C. A screenshot of settings   D. A green build badge

### 10. Why can code rollback be insufficient?

A. DNS always fails   B. Database migrations may be incompatible   C. CSS cannot be cached   D. Git cannot store history

