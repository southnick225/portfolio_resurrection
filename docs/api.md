# HTTP Interface

## Current interface

The application exposes five primary server-rendered pages, project case studies, and static assets. There is no resource API or form submission endpoint. Errors render HTML by default; clients requesting JSON retain JSON error responses. All error responses include `X-Robots-Tag: noindex, nofollow`.

Local base URL: `http://localhost:3000` (adjust for `PORT`). No deployed base URL has been verified.

| Method | Path | Handler | Response |
| --- | --- | --- | --- |
| GET / HEAD | `/` | Homepage controller | 200 HTML, or headers only |
| GET / HEAD | `/projects` | Projects controller | 200 HTML, or headers only |
| GET / HEAD | `/projects/:id` | Case-study controller; requires a matching project ID | 200 HTML; unknown ID gives 404 HTML/JSON |
| GET / HEAD | `/skills`, `/about`, `/contact` | Corresponding page controller | 200 HTML, or headers only |
| GET / HEAD | `/documents/nicholas-taylor-resume.pdf` | Static middleware | 200 PDF, or headers only |
| GET / HEAD | `/css/theme.css` | Static middleware | CSS, or headers only for HEAD |
| GET / HEAD | Existing paths under `/css/`, `/js/`, `/images/` | Static middleware | CSS, JavaScript, or image; headers only for HEAD |
| Any unmatched request | Any unmatched path | Catch-all middleware | 404 HTML or JSON by Accept header |

Express handles HEAD for all implemented GET page routes, returning response headers without a body. No page route requires credentials or consumes query parameters or request bodies; `/projects/:id` requires its path ID. No authentication or authorization middleware is configured. JSON and URL-encoded body parsers run before static delivery and route handling; no implemented application route consumes the parsed body.

## Homepage: `GET /`

Returns **200 OK — `text/html`** with the EJS homepage document, shared responsive header and animated hero, and a responsive footer. No path parameters, query parameters, request body, or credentials are required. Query values are ignored.

```sh
curl -i http://localhost:3000/
```

The page displays Nick Taylor branding, shared desktop/tablet navigation, and a mobile dropdown below 768px. The hero contains availability, a headline, responsive supporting text, View Projects (`/projects`) and Contact Me (`/contact`) links, a decorative image, and an animated tile background. It currently renders no featured-project list, Technical Expertise section, or engineering metrics. Résumé navigation opens the configured PDF in a new tab.

## Projects page: `GET /projects`

Returns **200 OK — `text/html`** using `pages/projects` with the shared header/footer, projects hero, data-driven project showcases, shared image previews, and engineering principles. No inputs or authentication are required; query parameters are ignored. The route passes `activeNav: 'projects'`, marking the header Projects link current. HEAD returns response headers without a body. Responsive styles are served by `/css/projectsPage.css`; `/js/projects.js` filters the rendered cards locally with counts matching the displayed projects and an accessible result announcement. The route supplies `skillsProjects` from `data/skillsProjects.json`; the shared `skills-project-preview.ejs` partial renders each record’s `imageUrl` or an image placeholder without project ID checks and `/css/skills-project-preview.css` supplies its styles. Filters are All Projects, Full-Stack, Frontend, Backend & APIs, SaaS, and AI Powered, matched against each record’s `categories` array. Empty categories display an explanatory message. Filtering sends no API requests. All projects remain visible without JavaScript. Project titles/cards navigate to `/projects/:id`; demo/source actions remain unavailable until configured. Project statuses and descriptions do not establish verified production integrations.

## Static asset: `GET /css/theme.css`

Serves `src/public/css/theme.css`, containing CSS custom properties for colors, fonts, spacing, shapes, layout, and motion. No application parameters, request body, or access credentials are required.

```sh
curl -i http://localhost:3000/css/theme.css
curl -I http://localhost:3000/css/theme.css
```

A normal successful GET returns **200 OK** with a CSS content type. HEAD returns headers without the file body. Default Express static middleware may also return conditional or range responses such as 304 or 206; no custom caching or range policy is configured.

Static middleware is mounted at `/`, mapping paths relative to `src/public`. Page templates load their corresponding styles, shared component assets, and native browser scripts. These include `/css/motion.css`, `/js/motion.js` (Projects/Skills/About/Contact entrances), `/js/projects.js` (filters), `/js/contact.js` (email copy), `/js/hero-grid.js` (homepage decoration), and `/js/header.js` (dropdown controls); these require no inputs or credentials and return 200 with CSS or JavaScript content types. Fonts load externally from Google Fonts. Missing assets fall through to the 404 handler. EJS templates and design documentation are outside the public directory.

## Résumé PDF: `GET /documents/nicholas-taylor-resume.pdf`

Serves the current public PDF as **200 OK — `application/pdf`** without credentials, query parameters, or a request body. HEAD returns headers without a body; ordinary static conditional/range behavior also applies. Header, mobile-menu, and About CTAs share the URL from `data/navigation.js` and open a new tab; the browser's PDF viewer provides download controls. The file is `src/public/documents/nicholas-taylor-resume.pdf`. No PDF-generation or download API is implemented.

## Unmatched requests

Paths and methods not handled above reach the catch-all middleware. For example, `GET /nonexistent` and `POST /` return **404**, not a custom 405 response. No POST route is implemented.

```sh
curl -i http://localhost:3000/nonexistent
curl -i -X POST http://localhost:3000/
```

**404 Not Found — `text/html` by default, or `application/json` with `Accept: application/json`**

HTML responses render `404.ejs` with a Page Not Found title and `noindex, nofollow` metadata. The JSON payload remains:

```json
{
  "message": "Route not found"
}
```

Error pages omit canonical and Open Graph URL tags; unrecognized paths are never advertised as canonical URLs.

## Error responses

Errors forwarded to the global error middleware receive the following response:

**500 Internal Server Error — `text/html` by default, or `application/json` with `Accept: application/json`**

HTML responses render `500.ejs` with a Server Error title and `noindex, nofollow` metadata. The JSON payload remains:

```json
{
  "message": "Internal server error"
}
```

The handler always sets status 500, including for body-parser errors such as malformed JSON; it does not preserve an error's original HTTP status. Parsing runs before routing, so a malformed supported body can produce 500 before an otherwise matching route or the 404 handler runs. Responses contain no stack trace or internal error details. There is no dedicated endpoint for triggering errors.

## Verification and planned interfaces

Source of truth: [`src/routes/index.js`](../src/routes/index.js), [`src/controllers/pageController.js`](../src/controllers/pageController.js), [`src/app.js`](../src/app.js), [`server.js`](../server.js), and [`src/public/css/theme.css`](../src/public/css/theme.css). See [architecture](architecture.md) for middleware order and rendering behavior.

`npm test` runs `node --test`, covering metadata/error negotiation, indexing directives, contact/social-link markup, and résumé delivery. Browser clipboard and animation behavior are not covered by the Node tests.

All page routes in the table above are implemented. No resource API or form endpoint is exposed. Deployment and a public base URL remain unverified.

## Skills page: `GET /skills`

Returns **200 OK — `text/html`** using `pages/skillsPage`. No inputs or authentication are required; query parameters are ignored. The page contains the shared responsive header, Technologies & Capabilities hero, four Engineering Capabilities cards, and Modern Development Workflow with five stages and an AI-assisted workflow callout, followed by four Experience Beyond the Code cards with skill tags and the shared responsive footer. `GET /css/skillsPage.css` serves its responsive styles, hero glow, and card layouts (200 CSS). Express also supports HEAD for these GET routes. Skills in Action selects the first two records from `data/skillsProjects.json` with titles, descriptions, statuses, technologies, and action labels. Each card renders Live Demo and GitHub Source buttons from its `actions` array. Null action URLs produce unavailable links without href attributes. Project images use the record’s `imageUrl`; empty values display an image placeholder. The shared footer appears after all sections; on mobile its fixed navigation marks Stack as current. No separate project-data API is exposed.

## About page: `GET /about`

Returns **200 OK — `text/html`** using `pages/aboutPage`. No inputs or authentication are required; query parameters are ignored. The page includes the shared header with About current, and the professional-background hero: introduction, profile summary, four metrics, and a static stack profile. `GET /css/aboutPage.css` serves the scoped responsive styling (200 CSS). HEAD is supported for both GET routes. The terminal display is decorative profile content, not a system-status or diagnostic API. My Journey follows with five career milestones, a connected timeline, phase badges, and a highlighted Current Focus card. How I Approach Engineering follows with three narrative paragraphs and a Core Principles card covering maintainability/scalability, root cause analysis, and tooling/AI adoption. Beyond the Code follows with introductory copy and three cards for fitness/wellness, reading/continuous learning, and gaming/competition. What I’m Building Today follows with current-goal copy, a View My Projects link to `/projects`, a new-tab résumé PDF link, and new-tab GitHub/LinkedIn profile links using the same configuration as Contact. The shared footer renders after all About sections and loads `/css/footer.css`; on mobile, Overview links to `/`, Projects to `/projects`, Stack to `/skills`, About to `/about`, and Connect to `/contact`, with About marked current. Resume is not included in the mobile footer.

## Contact page: `GET /contact`

Returns **200 OK — `text/html`** using `pages/contactPage` with the shared header/footer, three contact-channel cards, and an availability panel. No inputs or authentication are required; query parameters are ignored. HEAD returns headers without a body. `GET /css/contactPage.css` returns **200 CSS** with desktop, tablet, and mobile layouts. Contact content comes from `data/contact.json`. The email channel’s `address` supplies the displayed address, full-card `mailto:` link, and separate copy button. `/js/contact.js` copies locally, announces two-second success/failure feedback, and never submits a request to the server. LinkedIn/GitHub use configured URLs, full-card anchors, and new-tab navigation with `noopener noreferrer`. Missing addresses/URLs retain unavailable fallbacks. No contact submission endpoint, message storage, or email delivery service is implemented.

## Project case study: `GET /projects/:id`

Returns **200 OK — `text/html`** using `pages/projectCaseStudy` for an exact numeric project `id` from `data/skillsProjects.json` (for example `/projects/1`). The path ID is required; no body, authentication, or query parameters are needed. HEAD returns headers without a body. Unknown IDs return **404 HTML** by default or **404 JSON** with `Accept: application/json`, using `{"message":"Route not found"}`.

The server supplies title, description, status, preview, technologies, and actions from the matching record. Overview paragraphs, capabilities, version, development arrangement, role, project type, application type, runtime, and category come from that record’s nested `caseStudy` object. Null versions display Unreleased; empty image URLs display a placeholder; null action URLs render unavailable links. `/css/projectCaseStudy.css` returns responsive CSS. Both back links return to `/projects`. This is an HTML page route, not a JSON project API.

## SEO metadata

All HTML page routes use `partials/head.ejs` with escaped metadata passed by the controller. The five primary pages use approved titles/descriptions from `src/config/seo.js`; case studies use their project title/description and stable `/projects/:id` paths. Query strings and request Host headers do not influence canonical URLs. `SITE_URL` supplies the public origin for canonical and Open Graph URLs. Without that setting URL tags are omitted. Open Graph and Twitter/X share titles, descriptions, and optional absolute images; Twitter cards use `summary_large_image` when an image is configured, otherwise `summary`. Error responses include an `X-Robots-Tag` header, and HTML errors also include a robots meta tag.
