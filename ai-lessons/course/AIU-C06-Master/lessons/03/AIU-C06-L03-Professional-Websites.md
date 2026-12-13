# Building Professional Websites with AI

AI UNLOCKED  /  APPLEVATE  /  C06 • L03  /  90–120 minutes

## 01 | Website strategy

Start with a business objective and audience, not a color palette. A fictional bicycle repair shop needs visitors to compare services, find opening hours and request appointments. Define a conversion as a completed appointment request, not a page view. Gather verified service descriptions, prices, contact details and asset permissions. Record unknown facts rather than letting AI invent them. Define acceptance criteria: every page has working navigation, mobile layouts fit at 320 pixels and contact information matches the approved brief.

## 02 | Information architecture

Create a sitemap with Home, Services, About and Contact. Assign each page one primary purpose and a descriptive URL. Group related information under predictable navigation labels. A visitor should reach repair prices from the home page in one click. Ask AI to critique the sitemap against three visitor tasks, then test it with a person unfamiliar with the business. Keep internal links relative for a portable static site.

## 03 | Wireframing

Sketch the hierarchy before styling: header, main heading, service summary, evidence, call to action and footer. Make separate narrow and wide sketches. Put essential information before decorative imagery. Specify what happens when text wraps or an image fails. Annotate the contact form with labels, required fields and success or error states. Review the wireframe against the business goals before generating code.

## 04 | AI-assisted generation

Give the coding assistant the approved brief, sitemap, design tokens and file structure. Request one page and shared styles first, then review before expanding. Example prompt: Build semantic HTML for the Services page using verified content only; use relative links and shared CSS; include keyboard focus; report assumptions and tests. Ask for small patches rather than repeated wholesale rewrites. Run the generated site locally and inspect actual behavior.

# Building and optimizing

AI UNLOCKED  /  APPLEVATE  /  C06 • L03  /  90–120 minutes

## 05 | Reusable components

Define shared colors, spacing, typography and button styles with CSS custom properties. Use consistent header, navigation and footer markup. For a small static site, duplicate markup carefully and audit consistency; a template engine can eliminate duplication later. Components need clear states, including focus, hover and disabled where relevant. Avoid installing a framework solely to render four informational pages.

## 06 | Multi-page development

Create index.html, services.html, about.html, contact.html and assets/styles.css. Link pages with relative href values and identify the active navigation item with aria-current="page". Use a local HTTP server, such as python -m http.server 8000, from the project directory and open localhost:8000. Stop the server when finished. Do not expose a development server publicly. Check every navigation link from every page.

## 07 | Content integration

Write concise headings and specific calls to action. Replace generic AI claims with approved facts; never fabricate testimonials, awards or customer counts. Use licensed images, descriptive alternative text for meaningful images and empty alt text for decorative ones. A prototype form must clearly state that it does not send messages. Do not collect real customer information until a secure submission service and privacy process are in place.

## 08 | Technical SEO

Give every page a unique descriptive title and meta description. Use logical headings, descriptive links and crawlable HTML. Add canonical URLs and a sitemap only after the final public domain is known. Check robots directives before launch so staging restrictions do not accidentally block production. Structured data must describe real, verified information. Search rankings are not guaranteed by adding keywords or metadata.

# Quality and delivery

AI UNLOCKED  /  APPLEVATE  /  C06 • L03  /  90–120 minutes

## 09 | Performance

Compress images and provide appropriately sized versions. Set image width and height to reserve layout space; lazy-load below-the-fold images but not the primary hero image. Avoid unnecessary JavaScript and large font downloads. Use browser network tools and Lighthouse to identify bottlenecks. Record test conditions and compare before and after changes. A single lab score is not evidence of every visitor experience.

## 10 | Accessibility and usability

Use native controls, semantic landmarks, visible focus, labels and logical heading order. Check normal text contrast against the WCAG AA 4.5:1 threshold and large text against 3:1. Test keyboard navigation, zoom and narrow widths. Automated checks catch some defects, not all; manually verify meaningful reading order and error messages. Never claim full compliance solely from a passing automated scan.

## 11 | Cross-browser testing

Test current Chromium, Firefox and Safari where available. Use actual mobile devices when possible; record untested platforms explicitly. Check navigation, layout, images, keyboard interaction and form behavior. Test at 320, 768 and 1440 CSS pixels. Record expected result, actual result, browser and evidence. Fix reproducible defects and rerun related tests rather than assuming a screenshot proves compatibility.

## 12 | Commercial delivery

Prepare a README with local setup, file structure, content editing instructions and known limitations. Deliver source files, licensed assets, test evidence and an agreed scope. Separate prototype acceptance from production readiness: real forms, domain, HTTPS, privacy notices and monitoring require additional work. Obtain approval before publishing. Establish maintenance responsibilities and revision terms in writing.

# Practical laboratory

Five assignments • Use fictional or authorized data

## Exercise 1 | Brief and sitemap

Create a brief for the fictional bicycle repair shop. Define three visitor tasks, four pages, verified sample content clearly marked fictional and six measurable acceptance criteria. Draw narrow and wide wireframes.

## Exercise 2 | Build the website

Generate four linked HTML pages and shared CSS using the approved brief. Include consistent navigation, semantic landmarks, responsive layout and a clearly labeled non-submitting contact prototype. Run locally and inspect every page.

## Exercise 3 | Content and SEO audit

Write unique page titles and descriptions, check heading order, image permissions and alt text. Remove fabricated claims. Document which production SEO settings require a real domain.

## Exercise 4 | Quality assurance

Test every navigation link, keyboard focus, contrast, zoom and three viewport sizes. Run a performance audit and optimize one measurable bottleneck. Test two browser engines if available and record any untested environment.

## Exercise 5 | Client handoff

Package source and assets, README, test matrix, scope and limitations. Include a launch checklist covering HTTPS, real form integration, privacy, domain and client approval. Ask AI to review the package against your acceptance criteria and verify each finding.

## Reflection

Which visitor task does your website support best? Identify one measured improvement and one unresolved production requirement.

# Knowledge check

Choose one answer per question • Pass: 80%

## 1. What should determine a website sitemap?

A. Visitor tasks and business goals

B. Random page names

C. Animation count

D. Font choice

## 2. What should happen to unknown business facts?

A. Invent them

B. Flag for verification

C. Hide them in metadata

D. Publish as testimonials

## 3. What should wireframes establish first?

A. Hosting invoices

B. Final image compression

C. Content hierarchy and interactions

D. Search ranking

## 4. Which AI workflow is easiest to review?

A. Rewrite everything repeatedly

B. Publish immediately

C. Ignore requirements

D. Generate small changes and test them

## 5. What helps keep styling consistent?

A. Shared CSS custom properties

B. Random inline styles

C. Different fonts per page

D. Duplicated arbitrary colors

# Knowledge check

Choose one answer per question • Pass: 80%

## 6. How should a prototype contact form behave?

A. Pretend to send

B. Clearly disclose that it does not send

C. Collect real data silently

D. Expose credentials

## 7. What should each page have for SEO?

A. Identical titles

B. Hidden keywords

C. A unique descriptive title

D. Fake reviews

## 8. Which image optimization reduces layout shift?

A. Remove alt text

B. Use only GIFs

C. Hide all images

D. Specify width and height

## 9. What proves accessibility most reliably?

A. Automated checks plus manual testing

B. A single screenshot

C. A perfect color palette

D. AI assurance alone

## 10. What belongs in a professional handoff?

A. Only screenshots

B. Source, setup, tests and known limitations

C. Only a logo

D. Unverified compatibility claims