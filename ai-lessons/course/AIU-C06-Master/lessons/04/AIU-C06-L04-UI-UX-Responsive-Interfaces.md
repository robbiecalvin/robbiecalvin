# UI/UX Design & Responsive Interfaces

AI UNLOCKED  /  APPLEVATE  /  C06 • L04  /  90–120 minutes

## 01 | UI versus UX

UI is the visible and interactive surface; UX encompasses the entire experience of accomplishing a task. A beautiful dashboard that hides overdue tasks fails its purpose. For this lesson, build a fictional project dashboard where users can locate, filter and update tasks. Define success as completing those actions without assistance, rather than judging the interface solely by appearance.

## 02 | User research

Interview consenting potential users about their actual tasks, frustrations and environments. Avoid collecting unnecessary personal information. Create a provisional persona describing goals, constraints and device use, not invented demographic stereotypes. Label assumptions and distinguish them from observations. Ask AI to organize anonymized findings into themes, then check each theme against the evidence.

## 03 | User journeys

Map the sequence from opening the dashboard to finding an overdue task and marking it complete. Include decisions, feedback and recovery paths. What happens when no tasks match a filter? What happens if saving fails? Sketch a flow with entry, action, confirmation and error states. A flow is a hypothesis until tested with users.

## 04 | Visual hierarchy

Use size, spacing, alignment and contrast to communicate importance. Place the page heading and primary action before secondary statistics. Group related controls and use descriptive labels. Avoid using color alone to indicate status: pair red with the word Overdue. Compare a grayscale screenshot with the original to see whether hierarchy survives without color.

# Responsive design

AI UNLOCKED  /  APPLEVATE  /  C06 • L04  /  90–120 minutes

## 05 | Design systems

Define tokens for spacing, colors, typography and radii using CSS custom properties. Specify reusable button, card, input and status components with default, hover, focus and disabled states. Example: --space-2: 8px; --space-4: 16px. Keep semantic HTML beneath the visual styling. Document when each component should be used and avoid creating a new variant for every screen.

## 06 | Mobile-first development

Begin with a single-column layout and essential actions. Use a viewport meta tag and fluid widths. Add wider layouts only when content benefits from them. Keep controls comfortably sized and separated; aim for 44 CSS pixel targets where practical. Avoid hover-only functionality. Test on a real phone if available, including touch interaction and the on-screen keyboard.

## 07 | Responsive layouts

Use Grid for two-dimensional layouts and Flexbox for alignment along an axis. For example, grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); creates flexible cards. Choose breakpoints when content becomes cramped, not solely from device names. Test at 320, 768 and 1440 CSS pixels and at 200% zoom. Avoid fixed heights that clip translated or enlarged text.

## 08 | Navigation and interaction

Use links for navigation and buttons for actions. Give controls meaningful accessible names and keep navigation predictable. Mark the current page with aria-current where appropriate. Filters should show their active state and offer a clear reset. For a modal, use a native dialog where suitable, manage focus and allow Escape to close. Verify focus returns to the triggering control.

# Inclusive interaction

AI UNLOCKED  /  APPLEVATE  /  C06 • L04  /  90–120 minutes

## 09 | Microinteractions

Feedback should explain what happened: a task changes status, a save succeeds or an error needs attention. Use short transitions only when they clarify a change. Respect prefers-reduced-motion and avoid unnecessary movement. Announce meaningful asynchronous status changes with an appropriate live region. Never use animation as the sole confirmation of a critical action.

## 10 | Inclusive design

Use semantic landmarks, labels, visible focus and logical tab order. WCAG AA contrast thresholds are generally 4.5:1 for normal text and 3:1 for large text. Ensure errors identify the affected field and explain correction. Test keyboard-only operation and screen reader output where available. Automated accessibility checks are useful but cannot establish full conformance on their own.

## 11 | Usability testing

Give participants tasks rather than instructions about which buttons to press. Record completion, time, errors and comments with consent. For example, ask a participant to find overdue tasks and complete one. Identify patterns, prioritize blockers and retest after changes. Small samples reveal problems but do not establish population-wide statistics. If no participants are available, label self-testing as such.

## 12 | AI-assisted implementation

Supply the assistant with user tasks, wireframes, tokens, component states and acceptance criteria. Request a small working increment: build a task list with a labeled status filter and keyboard-operable completion buttons. Use fictional data and textContent for untrusted text. Review the diff and test empty, normal and error states. Keep the dashboard local; do not imply persistence or authentication unless implemented and verified.

# Practical laboratory

Five assignments • Use fictional or authorized data

## Exercise 1 | Research and journey

Define three dashboard user tasks and a provisional persona. Interview one consenting participant if available or label assumptions. Map the overdue-task journey including empty and error states. Submit the evidence and two measurable success criteria.

## Exercise 2 | Wireframes and tokens

Sketch narrow and wide layouts. Define four spacing tokens, semantic colors, typography and button/card states. Check contrast and annotate reading order. Explain why the primary action is visually prominent.

## Exercise 3 | Build responsive dashboard

Create HTML, CSS and JavaScript for six fictional tasks, status filtering, completion and reset. Use native controls, responsive cards and a clear empty state. Disclose that changes reset on reload unless persistence is implemented. Test at three widths.

## Exercise 4 | Accessibility and usability

Test keyboard navigation, visible focus, contrast, 200% zoom and reduced motion. Ask a consenting participant to find and complete an overdue task or label the test as self-testing. Record expected and actual outcomes and fix two observed defects where possible.

## Exercise 5 | Handoff and iteration

Submit source files, token reference, screenshots, test matrix and README. Include before/after evidence of one improvement, known limitations and a prompt for a narrowly scoped next change. Do not claim untested accessibility or browser compatibility.

## Reflection

Which task became easier after testing? Describe one observed improvement and one remaining usability risk.

# Knowledge check

Choose one answer per question • Pass: 80%

## 1. What distinguishes UX from UI?

A. UX includes the whole task experience

B. UX is only typography

C. UI is the database

D. They are identical

## 2. How should unverified persona details be treated?

A. As confirmed facts

B. As labeled assumptions

C. As customer quotes

D. As private credentials

## 3. What should a user journey include?

A. Only colors

B. Only successful clicks

C. Decisions and recovery paths

D. Only the final screen

## 4. How should overdue status be conveyed?

A. Red alone

B. Animation alone

C. Hidden metadata

D. Text plus visual styling

## 5. What is a design token?

A. A reusable named design value

B. A password

C. A browser cookie

D. A database row

# Knowledge check

Choose one answer per question • Pass: 80%

## 6. When should a responsive breakpoint be added?

A. Every 100 pixels

B. When content needs a layout change

C. Only on desktop

D. Never

## 7. Which control should mark a task complete?

A. An unlabeled image

B. A decorative span

C. A native button

D. A heading

## 8. What should motion respect?

A. Only brand colors

B. Only screen size

C. Only mouse position

D. Reduced-motion preferences

## 9. What is the normal text WCAG AA contrast threshold?

A. 4.5:1

B. 1:1

C. 2:1

D. No threshold

## 10. What makes usability testing useful?

A. Telling users exactly where to click

B. Observing task completion and iterating

C. Counting decorative icons

D. Assuming AI approval is proof