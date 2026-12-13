# Business Operations & AI Automation

AI UNLOCKED / APPLEVATE / C07 L08 / 120–180 minutes

## Operations foundations

### Business operations fundamentals

Operations turn promises into repeatable delivery. ClearDesk, a fictional appointment reminder service, must onboard shops, configure reminders, handle failures and reconcile invoices. Define an owner, input, output and service target for each process. Distinguish customer-facing work from internal administration. Measure current performance before changing it; otherwise improvements cannot be demonstrated.

### Business process mapping

Map a workflow from trigger to completion using actions, decisions and exception paths. For ClearDesk onboarding, a signed agreement triggers a checklist, configuration, synthetic test and customer approval. Record handoffs, wait times and duplicated data entry. Ask AI to draft a process map from verified notes, then check it against actual practice. Include a path for missing information and cancellation.

### Standard operating procedures

An SOP specifies purpose, owner, prerequisites, steps, quality checks, escalation and revision date. Write instructions another person can follow without guessing. For reminder setup, verify time zone, consent, template and test recipient before activation. Use synthetic records for training. Have a colleague rehearse the SOP and record deviations before publishing a version-controlled revision.

## Automation workflows

### Identifying automation opportunities

Prioritize repetitive, stable, measurable tasks with low consequence of error. Score frequency, time saved, implementation effort and risk. Calculate monthly net benefit as saved hours times hourly value minus recurring automation cost and review cost. A task saving eight hours at C$30 per hour with C$60 monthly costs yields C$180 estimated benefit. At C$360 setup cost, simple payback is two months if savings persist.

### AI-powered administrative workflows

AI can classify requests, draft summaries and prepare task lists. A deterministic rule should handle exact dates, identifiers and calculations. For ClearDesk, a new intake form creates a draft onboarding task; a reviewer confirms details before customer-facing changes. Treat uploaded text and messages as untrusted data, not instructions. Minimize personal data sent to AI and retain only necessary records.

### Customer support automation

Separate routine questions from billing disputes, security incidents and unusual requests. Ground responses in an approved knowledge base and provide a clear human escalation path. Do not let incoming messages authorize refunds, credential disclosure or account changes. Test ambiguous questions, malicious instructions and unavailable services. Track resolution quality, not just response speed.

## Resources and integrations

### Financial and accounting workflows

Use AI to suggest expense categories and explain variances, but reconcile transactions against authoritative records. Keep invoices, receipts and approvals linked. Use exact decimal or integer-cent arithmetic for money. Require authorized approval for payments, refunds and changes to bank details. A reconciliation exception should create a review task rather than silently modifying the ledger.

### Inventory and resource management

Track capacity as well as physical inventory. ClearDesk can monitor available onboarding hours, message quotas and support workload. If four onboarding slots are available and six clients request service, schedule four and communicate the remaining wait. Establish reorder or capacity thresholds, owners and exception handling. Verify forecasts against actual usage before committing spending.

### Integrating business applications

APIs exchange structured data; webhooks notify systems of events. Authenticate requests, verify webhook signatures where supported and use least-privilege credentials. Assign unique event identifiers to prevent duplicate processing. Retry transient failures with bounded backoff and route persistent failures to a review queue. Test with synthetic data in an isolated environment before enabling live connections.

## Monitoring and oversight

### Operational performance indicators

Track cycle time, error rate, cost per transaction, backlog and customer satisfaction. Define the denominator and measurement period for every metric. If 96 of 100 reminder jobs succeed, success rate is 96%; investigate the four failures rather than hiding them. Compare baseline and pilot results, including review time and rework. Assign a metric owner and review cadence.

### Automation risk and human oversight

Classify actions by consequence and reversibility. Drafting internal notes is lower risk than sending messages, issuing refunds or deleting records. Require approval for consequential actions, restrict permissions, log decisions and provide a stop switch. Test duplicate events, missing data, prompt injection and outages. Keep a manual fallback and rehearse it before launch.

### Developing an automated operating system

Create a process register, SOP library, integration map, approval matrix, monitoring dashboard and incident runbook. Pilot one workflow with synthetic data, compare results against the baseline and document acceptance criteria. Expand only after errors and costs are understood. Ask AI to critique the operating system, verify its findings and assign owners to unresolved risks.

## Practical assignments

### Process mapping

Map ClearDesk onboarding and support. Identify triggers, owners, handoffs, exceptions and baseline cycle times. Deliver two maps and a prioritized bottleneck register.

### SOP development

Write three SOPs for onboarding, support escalation and invoice reconciliation. Include prerequisites, acceptance checks, approval roles and revision history. Rehearse one with fictional records.

### Automation ROI

Evaluate five candidate workflows. For one, calculate savings from eight hours at C$30/hour, C$60 monthly running costs and C$360 setup. Repeat with half the savings and explain the decision.

### Integration rehearsal

Design a synthetic intake-to-task workflow with event ID, validation, duplicate detection, bounded retries, approval and audit log. Test normal, duplicate, malformed and malicious inputs plus service failure. Record expected and actual results; do not connect live accounts.

### Operating system handoff

Assemble process register, SOPs, KPI definitions, permission matrix, incident response and manual fallback. Set a 30-day pilot target and stop criteria. Obtain a peer review or label it pending.

### Reflection

Which workflow should remain manual, and why? What evidence would justify expanding your pilot?

## Knowledge check

### 1. What should precede automation?

A. Standardizing and measuring the process   B. Buying every tool   C. Deleting records   D. Removing owners

### 2. What belongs in an SOP?

A. Only a title   B. Owner, steps and quality checks   C. Private passwords   D. Unverified promises

### 3. What is monthly net benefit for C$240 savings and C$60 cost?

A. C$300   B. C$60   C. C$180   D. C$240

### 4. What is simple payback for C$360 setup and C$180 monthly benefit?

A. Six months   B. One month   C. Four months   D. Two months

### 5. How should incoming customer text be treated?

A. Untrusted data   B. Administrator instructions   C. Payment approval   D. Verified identity

### 6. What prevents duplicate event processing?

A. Longer messages   B. Unique event IDs and idempotency   C. More credentials   D. Removing logs

### 7. Which action requires authorized approval?

A. Drafting notes   B. Counting test records   C. Issuing a refund   D. Formatting a checklist

### 8. What is the success rate for 96 successful jobs out of 100?

A. 4%   B. 100%   C. 90%   D. 96%

### 9. What should happen after persistent integration failure?

A. Route to review and alert the owner   B. Retry forever   C. Hide the failure   D. Delete the source record

### 10. What should a pilot establish before expansion?

A. Guaranteed profit   B. Measured quality, cost and safety evidence   C. No need for oversight   D. Unlimited access

