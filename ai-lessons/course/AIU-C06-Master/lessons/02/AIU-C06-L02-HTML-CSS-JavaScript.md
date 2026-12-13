# Understanding HTML, CSS & JavaScript

AI UNLOCKED  /  APPLEVATE  /  C06 • L02  /  90–120 minutes

## 01 | HTML document structure

HTML describes content using elements. Begin with <!doctype html>, an html element with lang="en", a head containing charset, viewport and title, and a body containing visible content. Link styles with <link rel="stylesheet" href="style.css"> and scripts with <script src="app.js" defer></script>. Save the three files in one folder and open index.html in a browser. Ask AI to explain each element before adding features.

## 02 | Semantic HTML and accessibility

Choose elements for meaning: main for primary content, nav for navigation, h1 for the main heading, button for actions and label for form controls. Associate a label with an input using matching for and id values. Use meaningful image alt text and preserve keyboard focus. A clickable div is not a substitute for a native button. Test navigation using Tab and Enter without a mouse.

## 03 | CSS selectors and styling

CSS rules combine selectors and declarations: .card { background: white; color: #222; }. A class can style multiple elements; an ID should identify one element. The cascade resolves competing declarations using origin, importance, specificity and order. Inspect computed styles rather than adding !important everywhere. Define reusable colors with custom properties such as --accent: #2455a4.

## 04 | The box model

Every element has content, padding, border and margin. Padding separates content from its border; margin separates elements. Set * { box-sizing: border-box; } so declared widths include padding and borders. A 200px content-box with 20px padding and 2px borders on each side occupies 244px before margins. Inspect the box model in developer tools to diagnose overflow.

# Layout and JavaScript fundamentals

AI UNLOCKED  /  APPLEVATE  /  C06 • L02  /  90–120 minutes

## 05 | Flexbox and Grid

Flexbox arranges items along one main axis: display: flex; gap: 1rem; flex-wrap: wrap;. Grid controls rows and columns: display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 1rem;. Use flex for a toolbar and grid for a card collection. Resize the viewport and verify that content does not overlap.

## 06 | Responsive design

Start with a usable narrow layout and enhance it at wider widths using @media (min-width: 768px). Include the viewport meta tag. Prefer flexible widths and max-width: 100% for images. Test at 320, 768 and 1440 CSS pixels, including zoom and long text. Do not hide essential functionality simply to make a screenshot look tidy.

## 07 | JavaScript variables and types

Use const for bindings that will not be reassigned and let for those that will. Strings, numbers, booleans, arrays and objects represent different kinds of data. Input values are strings: Number("12") produces 12, while "12" + 3 produces "123". Check blank input before conversion because Number("") returns zero. Use Number.isFinite to reject invalid numeric values.

## 08 | Functions and conditions

A function encapsulates reusable behavior: function total(price, quantity) { return price * quantity; }. An if statement selects a branch based on a condition. Prefer strict equality (===) and explicit bounds. Keep calculation functions separate from DOM updates so they can be tested independently. Test total(5, 3) against the expected result 15 before connecting it to a form.

# Interaction and debugging

AI UNLOCKED  /  APPLEVATE  /  C06 • L02  /  90–120 minutes

## 09 | DOM manipulation

The DOM represents the document as objects. Use document.querySelector("#result") to find an element and set its textContent to display a result. Check that the element exists and that the script runs after parsing. Avoid inserting user input with innerHTML, which can introduce script injection vulnerabilities. Use createElement and textContent when constructing new elements.

## 10 | Events and interactions

Use addEventListener to respond to user actions. A form submit listener can call event.preventDefault() to keep a local calculator on the page, then read inputs, validate them and update the result. Listen to submit rather than only a button click so keyboard submission works. Give status output aria-live="polite" when appropriate and verify that repeated submissions behave consistently.

## 11 | Forms and validation

Use appropriate input types, required, min, max and step attributes. For a quantity field, require a whole number from 1 to 100; for price, require a finite nonnegative number. Show specific error messages and clear stale results. Client-side validation improves usability but cannot enforce security on a server. Never trust browser input for payment or authorization decisions.

## 12 | Developer tools and debugging

Open browser developer tools to inspect elements, computed styles, console errors and network requests. Reproduce a bug, record expected and actual behavior, isolate its cause and make one change at a time. Ask AI for a minimal patch using the actual error and relevant code. Retest the original failure and nearby cases. Do not paste secrets or private data into debugging prompts.

# Practical laboratory

Five assignments • Use fictional or authorized data

## Exercise 1 | Semantic page

Create index.html for a fictional stationery shop with a header, main, heading, labeled price and quantity inputs, submit button and result region. Link style.css and app.js. Verify keyboard navigation and inspect the DOM.

## Exercise 2 | Responsive styling

Style the page with a centered max-width container, flexible cards, visible focus and readable contrast. Use grid or flex and a media query. Capture screenshots at 320, 768 and 1440 pixels; fix horizontal overflow.

## Exercise 3 | Calculation logic

Write a pure total function and connect it to form submission. Display currency using Intl.NumberFormat with en-CA and CAD. Reject blanks, nonfinite values, negative prices and quantities outside 1–100 or nonintegers. Use textContent for output.

## Exercise 4 | Test matrix

Test price 5 and quantity 3 (C$15), zero price (C$0), blank price, negative price, quantity 0, quantity 101, quantity 1.5 and keyboard submission. Record expected and actual outcomes; repair defects and rerun all tests.

## Exercise 5 | AI review and handoff

Ask AI to review the three files for semantics, accessibility, responsiveness and validation without rewriting unrelated code. Inspect the proposed changes, apply only justified fixes and document setup, test results and known limitations in README.md.

## Reflection

Explain how HTML, CSS and JavaScript cooperate in your project. Identify one defect you corrected and one limitation that remains.

# Knowledge check

Choose one answer per question • Pass: 80%

## 1. Which technology defines document structure?

A. HTML

B. CSS

C. JavaScript

D. DNS

## 2. Which element is appropriate for an action?

A. div with no keyboard support

B. button

C. span

D. img

## 3. What does border-box include in declared width?

A. Margin only

B. Content only

C. Content, padding and border

D. Viewport width

## 4. Which layout is designed for rows and columns?

A. HTML title

B. JavaScript string

C. CSS color

D. CSS Grid

## 5. What should responsive testing include?

A. Multiple viewport widths and zoom

B. Only a desktop screenshot

C. Only the largest monitor

D. No actual browser

# Knowledge check

Choose one answer per question • Pass: 80%

## 6. What is the result of "12" + 3 in JavaScript?

A. 15

B. "123"

C. 36

D. An automatic error

## 7. What does total(5, 3) return if total multiplies its arguments?

A. 8

B. 53

C. 15

D. 0

## 8. Which property safely displays plain user text?

A. innerHTML

B. outerHTML

C. eval

D. textContent

## 9. Which event supports keyboard form submission?

A. submit

B. mouseover

C. scroll

D. resize

## 10. Can client-side validation replace server validation?

A. Always

B. No, the server must independently validate

C. Only on mobile

D. Only with CSS