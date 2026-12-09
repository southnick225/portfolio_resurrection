# Application Architecture

## Overview

Portfolio Resurrection is an early-stage Node.js/Express portfolio using server-side EJS rendering. The five primary routes render Home, Projects, Skills, About, and Contact, with an additional project-case-study route. The app also serves images, browser assets, a résumé PDF, and negotiated HTML/JSON error responses. It has no Angular application, database, authentication, external integrations, or separate frontend build pipeline.

## Verified technologies

| Technology | Configuration and responsibility |
| --- | --- |
| Node.js | Runtime using ES modules and `import.meta.dirname`; no runtime version is pinned. |
| Express | Manifest `^5.3.0`; lockfile `5.3.0`. HTTP routing, middleware, and static delivery. |
| EJS | Manifest `^7.0.2`; lockfile `7.0.2`. Renders all pages, reusable partials, and HTML error pages. |
| npm | Lockfile-based dependency installation and start, development, and test scripts. |
| HTML/CSS | Responsive pages, shared component styling, theme/motion tokens, and accessible progressive enhancements. |

Express and EJS are the only direct dependencies. Tailwind CDN references belong to design mockups, not an installed application styling framework.

## Structure and responsibilities

```text
server.js                         HTTP listener and startup error handling
data/
  navigation.js                   Shared page and résumé destinations
  skillsProjects.json             Project records, previews, categories, case studies
  contact.json                    Email, external profiles, and availability copy
src/
  app.js                          Express setup, public view locals, middleware/errors
  routes/index.js                 Six page route patterns and catch-all 404
  controllers/pageController.js   Rendering, project lookup, and 404 negotiation
  config/seo.js                   Metadata and deployment URL/image configuration
  views/pages/                    Home, Projects, case studies, Skills, About, Contact
  views/partials/                 Head, header/footer, navigation, previews/actions/icons
  views/404.ejs, views/500.ejs     Generic HTML errors
  public/css/                     Theme/motion tokens and page/component styles
  public/js/header.js             Mobile dropdown controls
  public/js/hero-grid.js          Decorative homepage tile animation
  public/js/motion.js             One-time observed entrance groups
  public/js/projects.js           Client-side category filters and announcements
  public/js/contact.js            Email clipboard interaction and feedback
  public/images/                 Portraits and social/project preview assets
  public/documents/              Served résumé PDF
test/                            Node metadata/contact/résumé tests
docs/                            Architecture, HTTP reference, design artifacts
package.json, package-lock.json   Scripts, dependency ranges and locked versions
.gitignore                       Excludes dependencies, environment files, logs
```

## Initialization and configuration

`server.js` imports the exported Express app from `src/app.js`, listens on `process.env.PORT || 3000`, and logs the listening port. A server `error` event logs the error and sets `process.exitCode = 1`.

The app selects `ejs` as its view engine, then registers middleware in this order:

1. `express.json()`.
2. `express.urlencoded({ extended: true })`.
3. `express.static(...)`, resolving `src/public` relative to the app module.
4. Page router mounted at `/`, registering all six page routes followed by catch-all HTML/JSON 404 middleware.
5. Four-argument error middleware returning HTML/JSON 500 with indexing disabled.

The `views` setting resolves `src/views` relative to the app module. Controllers render page templates with metadata, active navigation, and route-specific data. `app.locals` exposes navigation, fallback metadata/navigation state, and social profile URLs to all views. `socialLinks.github` and `socialLinks.linkedin` use direct `find()` lookups in `data/contact.json`; Contact, About, and the footer therefore share one URL configuration.

## Actual request lifecycle

```mermaid
flowchart TD
    A[Incoming HTTP request] --> B[Express JSON and URL-encoded parsers]
    B --> C[Static middleware: src/public]
    C -->|File served| D[Static response]
    C -->|Falls through| E{Page route matches?}
    E -->|Yes| F[Page controller]
    F --> G[EJS page and shared partials → 200 HTML response]
    E -->|No| H[Catch-all handler]
    H --> I[404 HTML or JSON response]
    B -->|Error| J[Global error middleware]
    C -->|Error| J
    F -->|Error| J
    J --> K[500 HTML or JSON response]
```

The root request flow is request → middleware → router → controller → EJS rendering → HTML response. See [HTTP interface](api.md) for response details.

## Skills page

`GET /skills` renders `src/views/pages/skillsPage.ejs`, reusing the header with Skills highlighted and linked in desktop/mobile navigation. `/css/skillsPage.css` styles Technologies & Capabilities: a responsive heading with a #0F97FF Capabilities accent, description, and five core-technology pills. A subtle, top-centered blue-to-cyan glow follows the tablet reference at desktop, tablet, and mobile widths. A non-interactive blurred CSS pseudo-element provides the glow without a grid background. Engineering Capabilities follows the hero divider with four semantic article cards: Application Architecture, API Development & Integration, Authentication & Security, and Troubleshooting & Reliability. The design references determine the copy, dark surfaces, blue decorative inline SVG icons, borders, and responsive spacing; CAP badges are omitted. CSS uses a two-column grid from 768px and stacked cards below 768px. Shared scroll entrances progressively enhance the content without additional dependencies; see Skills page motion below. Modern Development Workflow follows with a semantic ordered list of Plan, Build, Test, Review, and Deploy stages, decorative accent bars (blue, with green for Deploy), and an AI-assisted workflow callout. Its grid uses five columns at 1024px and above, three from 768px to 1023px, and one below 768px. Stage numbers follow the breakpoint references, with only Deploy numbered on tablet. Cards are informational, not interactive controls or live progress indicators. Experience Beyond the Code follows with four semantic article cards covering site reliability and technical support, data operations and systems, technical training and collaboration, and full-stack software development. Each card has a description and a four-item skill list. The grid uses two columns from 768px and stacks below 768px; all screen sizes show category labels and decorative inline SVG icons. Desktop and tablet share the same card typography, rounded tags, and 16px corners, with larger desktop padding and grid spacing; mobile retains its compact layout. Skills in Action selects the first two records in `data/skillsProjects.json` using `skillsProjects.slice(0, 2)` in the page template and renders those project cards, side by side on desktop, stacked with split information/preview columns on tablet, and stacked vertically on mobile. A shared EJS preview partial renders each record’s `imageUrl` or a placeholder without checking project IDs. Its base and responsive styles live in `/css/skills-project-preview.css`; views reusing the partial should load this stylesheet alongside `/css/theme.css`. The page stylesheet retains the surrounding project card and section layout. The route passes the complete project array, so additional records remain available for other views without appearing in Skills in Action. Skills in Action cards use the former tablet capability-card hover treatment: a blue border and soft blue shadow, with transitions disabled for reduced motion. Tablet cards use 20px padding and 16px corners. Existing hover feedback on capability cards, workflow stages, experience cards, core-technology pills, and shared header/footer elements is preserved alongside focus, current-page, and expanded-menu states. The page includes the shared footer partial and loads `/css/footer.css`.

`data/skillsProjects.json` stores the Developer Portfolio Application and Full-Stack Business Application design records, including descriptions, technology arrays, reference statuses, and an `actions` array with Live Demo and GitHub Source labels and null URLs. The page controller imports these records and passes `skillsProjects` to EJS; titles, descriptions, statuses, technologies, and action labels are escaped when rendered. Each project’s `actions` array defines `type` (demo/source), `label`, and `url`. Both links render as styled buttons with individual hover backgrounds, border highlights, shadows, and a subtle lift. Null URLs produce disabled links without destinations; button hover styling is independent of the card hover. Transitions respect reduced motion. The shared preview displays an image with descriptive alt text and lazy loading, or an image placeholder when `imageUrl` is empty. The Live Production label is design copy, not verification of deployment.

## Routes, templates, and styling

Routing uses `express.Router()` in `src/routes/index.js`, mounted once by `src/app.js`. Route registrations delegate to named handlers in `src/controllers/pageController.js`, which imports the project/contact JSON data, selects projects by ID, and renders EJS with the existing locals. Unknown project IDs call `next()` and reach the router’s final 404 handler. The root handler renders the homepage without consuming parameters or parsed bodies. No separate model or service layer is needed for the current static data.

`src/views/404.ejs` and `500.ejs` render generic error pages through the shared head partial. Controllers supply metadata and active navigation alongside existing page data. HTML error pages have appropriate titles and `noindex, nofollow`; they omit canonical URLs.

Static files are mounted at the URL root: `src/public/css/theme.css` is available at `/css/theme.css`. The theme defines reusable design variables. `/css/header.css` adds reference-specific header colors, Sora/Geist typography, and responsive layouts. The homepage loads these fonts from Google Fonts with sans-serif fallbacks. Design artifacts under `docs/designs` are outside the static root and are not served by this middleware.

### Hero tile background

Below 768px, the homepage hero fills the available viewport between the fixed 64px header and 64px bottom navigation, subtracting top and bottom safe-area insets. CSS uses `100dvh` with a `100vh` fallback and vertically centers the content with balanced padding. A minimum height allows the hero to grow and scroll on short screens or with enlarged text. The absolute grid fills the taller hero automatically through its existing ResizeObserver; desktop and tablet sizing are unchanged.

The homepage loads `/css/hero-grid.css` and the native ES module `/js/hero-grid.js`. An `aria-hidden`, pointer-transparent grid layer sits beneath the restored hero image without changing foreground content or spacing. The image retains its right alignment, gradient masks, and desktop/tablet opacity and is hidden below 768px; both decorative layers remain behind the hero content. CSS Grid uses 44px square tiles (36px below 768px); ResizeObserver rebuilds tiles when dimensions change. The grid occupies the left 50% of the hero on desktop/tablet and the full width below 768px. Mobile retains only the top and bottom fades, with no horizontal fade. Intersecting masks fade in over the top 8% of the grid, leave its left edge fully visible, dissolve its right edge from 75% to 100% of the grid width toward the image, and fade out from 72% to full transparency at 96% of the hero height. The homepage body uses the theme background `#0B1018`, matching the hero and following section.

`createHeroGrid(element)` is reusable and returns a cleanup function. Random timeouts every 160–320ms select individual tiles and occasional adjacent pairs, capped at eight active flips with a six-second per-tile cooldown. Flips take 1000–1500ms and complete a full rotation with gentle acceleration and deceleration, returning to the original orientation without a reset snap. Independent random blue border pulses last 900–1400ms, with a 65% chance per scheduling tick, at most five active, and a five-second per-tile cooldown. Border overlays animate opacity without affecting tile layout or flap shading. Only transforms and pseudo-element opacity animate. Reduced motion retains the static grid. Visibility and intersection observers suspend animation when hidden or offscreen. Page exit clears timers, disconnects observers, and removes instance listeners; page restoration mounts fresh instances.

Tune timing, duration, cooldown, group/accent probability, concurrency, and border-pulse settings in `CONFIG` in `hero-grid.js`. Tune tile sizes, surface/border/accent colors, accent and border-flash opacity, perspective, and fade stops in `hero-grid.css`. No dependencies or API changes are required.

### Responsive footer

All five pages (homepage, Projects, Skills, About, and Contact) include `src/views/partials/footer.ejs` after `main` and load `/css/footer.css`. At 768px and above, the footer displays Nicholas C. Taylor’s branding and tagline, GitHub/LinkedIn profile links, and copyright text with the year computed at render time. Social destinations come from the Contact channel configuration via `app.locals.socialLinks`; configured links open new tabs with `rel="noopener noreferrer"` and accessible new-tab labels. Missing URLs retain disabled placeholders. The commented-out Twitter/X markup is not displayed.

Below 768px, a fixed bottom navigation bar replaces the desktop footer; body padding reserves its 64px height and the device safe area. Its five links are Overview (`/`), Projects (`/projects`), Stack (`/skills`), About (`/about`), and Connect (`/contact`). Labels stay the same across pages; Resume is not part of the mobile footer. The route’s `activeNav` (`home`, `projects`, `skills`, `about`, or `contact`) applies `footer-mobile-current` and `aria-current="page"` to the matching link. Icons are decorative inline SVG with `aria-hidden="true"`. CSS provides hover and visible keyboard-focus states, with hover transitions disabled for reduced motion. No footer JavaScript or additional dependencies are required.

### Responsive header behavior

Desktop and tablet (768px and above) use an 80px fixed header; mobile uses 64px with safe-area support. The initials logo and `/images/profile_black_white_avatar_photo.webp` provide branding on larger screens, with `/images/hero_section_image.webp` selected for the mobile avatar. The homepage hero contains an availability badge, heading, responsive description, and links to `/projects` and `/contact`; it does not currently render engineering metrics or featured-project sections.

`data/navigation.js` defines Home (`/`), Projects (`/projects`), Skills (`/skills`), About (`/about`), Contact (`/contact`), and Résumé (`/documents/nicholas-taylor-resume.pdf`). The desktop primary navigation excludes Résumé, which is rendered separately as a CTA; the mobile menu includes it. The shared navigation-link partial handles destinations, `aria-current`, and PDF/new-tab labels. Controllers provide `activeNav`, with case studies marking Projects active.

`/js/header.js` updates the mobile menu's `hidden` state and the toggle's `aria-expanded`. Escape closes the menu and restores toggle focus; outside clicks and changes at the 768px breakpoint close it. Hamburger lines have CSS transitions, while the menu panel itself opens/closes immediately. Without JavaScript the dropdown stays hidden, but the fixed mobile footer still exposes all five main page destinations. No client framework is used.

## Middleware, errors, and security

Body parsers are registered, but there are no form submission handlers, domain validation, or sanitization routines. Parsing failures reach the global handler, which always responds with status 500 rather than preserving an error's original status.

Unknown requests return HTML 404 pages by default; clients preferring JSON retain the generic JSON payload. The global error handler applies the same negotiation to status 500, without exposing stacks or internal details. Both set `X-Robots-Tag: noindex, nofollow`. The error middleware delegates if headers have already been sent. Server event errors are logged separately by `server.js`.

There is no custom authentication, authorization, session handling, rate limiting, CORS configuration, CSRF protection, or security-header middleware. `.env` is excluded from Git. No application route currently interpolates user input into HTML.

## Environment and deployment

| Setting | Behavior |
| --- | --- |
| `PORT` | HTTP listener port; defaults to `3000`. |
| `SITE_URL` | Optional HTTP(S) origin used for canonical and Open Graph URLs; paths, credentials, query strings, and fragments are rejected. |
| `SEO_IMAGE_URL` | Optional HTTP(S) URL or public path resolved against `SITE_URL`; defaults to the hero image when an origin is configured. |
| `SEO_IMAGE_ALT` | Optional sharing-image description; defaults to the professional name/title. |
| Development | `npm run dev` runs `node --env-file=.env --watch server.js`; requires a local `.env` file. |
| Standard startup | `npm start` runs `node server.js`; reads process environment without automatically loading `.env`. |

SEO configuration is read in `src/config/seo.js`; relative sharing-image paths require `SITE_URL`. No secret values are required by the implemented handlers.

Render is identified as the intended hosting target in project documentation. No Render configuration, container definition, CI deployment workflow, or verified live deployment URL is present. TODO: Document the verified hosting configuration when available.

## Decisions, tradeoffs, and remaining work

- Separating the app from its listener permits importing the app without starting the production listener.
- A router separates endpoint registration from controller rendering and data lookup; static JSON data does not require an additional service or model layer.
- Static asset and view directory paths are module-relative.
- Generic JSON errors limit internal details in responses, but the fixed 500 status loses distinctions between client parsing errors and server errors.
- All primary pages, project case studies, contact/profile navigation, and résumé delivery are implemented. Project demo/source URLs remain unconfigured, and the second project is explicitly planned/in development. Deployment and a public base URL remain unverified.

`npm test` invokes Node's built-in test runner. `test/seo.test.js` covers metadata, page/error responses, escaping, configuration, and static delivery; `test/contact.test.js` covers email/social-link markup; `test/resume.test.js` covers the PDF and shared résumé links. The résumé test verifies `/documents/nicholas-taylor-resume.pdf`. No lint or build script is defined. Node tests do not verify browser clipboard behavior or visual motion.

## About page hero

`GET /about` renders `src/views/pages/aboutPage.ejs` with `activeNav: 'about'`. The shared navigation definition enables About at `/about`. The page reuses the header and mobile menu script, and loads scoped `aboutPage.css` after the theme and header styles. The professional-background hero, My Journey timeline, How I Approach Engineering section, Beyond the Code section, and What I’m Building Today panel are implemented; the shared footer partial is rendered after main with `/css/footer.css`.

The desktop design in `docs/designs/about_page` determines the palette, translucent profile card, and four-metric layout across all sizes. At 1024px and above, introduction and profile use a 7:5 grid; tablet and mobile stack them. Mobile reduces typography and padding while preserving desktop styling. The profile uses Nicholas C. Taylor branding; the reference persona’s location and version badge are omitted. Experience, availability, and stack labels are reference content, and the terminal/online display is static rather than a live diagnostic integration. Inline decorative SVGs avoid icon dependencies; the shared motion controller supplies the progressive entrances described below.

My Journey uses a semantic ordered list of five milestones following the desktop reference copy: education, configuration/training, technical operations/reliability, frontend/full-stack engineering, and current focus. Desktop translucent surfaces, phase badges, a connected vertical rail, blue markers, and the highlighted final card remain consistent across sizes; tablet/mobile reduce typography and padding and allow headings/badges to wrap. Reduced-motion preferences disable marker pulsing and transitions. Reference career copy is presented as portfolio content; the mobile-only dates and conflicting degree abbreviation are omitted in favor of the desktop reference.

How I Approach Engineering follows the timeline using the desktop reference’s dark gradient panel, blue left accent, narrative copy, and inset Core Principles card. The three principles use semantic headings and a list with decorative green inline SVG icons. The narrative and principles sit side by side at 1024px and above and stack below that breakpoint. Smaller screens adjust spacing and typography while retaining desktop colors, surfaces, icons, and copy. This section reuses the shared progressive entrance utility without additional dependencies.

Beyond the Code follows the philosophy section with the desktop reference introduction and three semantic personal-interest cards. The translucent dark surfaces, pale-blue icon tiles, copy, rounded corners, and hover treatment remain consistent across breakpoints. Three columns appear at 768px and above; mobile stacks cards with icons beside their text. Decorative inline SVGs avoid icon dependencies, and reduced motion disables hover transitions. Shared progressive entrances enhance the existing content without introducing additional About sections.

What I’m Building Today is the final implemented About section. It retains the desktop gradient surface, subtle glow, pale-blue primary project action, secondary résumé action, and social-link styling across sizes. Desktop places actions beside the copy; smaller screens stack the panel content, and mobile stacks full-width buttons. View My Projects navigates to `/projects`. GitHub and LinkedIn reuse the Contact page URLs through `app.locals.socialLinks` and open in new tabs with `rel="noopener noreferrer"` and accessible new-tab labels, retaining their hover feedback. Download Résumé reuses the résumé URL from `data/navigation.js` and opens the PDF in a new tab, retaining its existing button styling. Transitions respect reduced motion.

## Contact page


`GET /contact` is registered in `src/routes/index.js` and delegates to `renderContact` in `src/controllers/pageController.js`, which renders `src/views/pages/contactPage.ejs` with the trusted static content in `data/contact.json` and `activeNav: 'contact'`. The template reuses the shared header/footer and `partials/contact-icon.ejs` for inline SVG icons; `src/public/css/contactPage.css` contains scoped responsive styling. The desktop/tablet layout has three contact columns and two preference columns, which stack below 768px. Sora headings and Geist body text match the existing site.

Contact details are maintained in `data/contact.json`: the email channel’s `address` supplies its displayed address, mailto destination, and copy value; other channels retain their existing URLs and labels, with null URLs rendering unavailable anchors. Availability copy is maintained in the same file. The shared motion script progressively enhances Contact entrances; no new dependencies, services, forms, or persistence are required. The shared navigation, mobile footer Connect link, and homepage Contact Me action point to `/contact`. The mobile footer Projects link uses `/projects`.

## Projects page

`GET /projects` renders `src/views/pages/projects.ejs` with `activeNav: 'projects'`. The template reuses the shared header/footer, theme styles, and mobile menu script, and implements the desktop reference content from `docs/designs/projects_page`: a hero, project cards rendered from `data/skillsProjects.json`, shared image previews, and an engineering principles panel. Scoped `/css/projectsPage.css` keeps information and preview columns side by side from 1024px, stacks them below that width, and stacks the three principles below 768px. Project images scale within their cards at a 16:9 aspect ratio using object-fit containment. Sora and Geist match existing pages.

`/js/projects.js` progressively enables category filters, updates pressed states, hides nonmatching cards, and announces result counts. Counts are computed from the supplied project records. Each record’s `categories` array supports `full-stack`, `frontend`, `backend-apis`, `saas`, and `ai-powered`; a project may belong to multiple categories. All Projects displays every record; an empty category displays a message. The portfolio is categorized as full-stack and business application records as full-stack/SaaS. Specialized frontend, backend/API, and AI categories remain empty until matching records are added. With JavaScript disabled all cards remain visible. Project/source destinations remain unavailable anchors without href attributes. The reference project descriptions, status badges, metrics, and topology are presentation content rather than verified production claims or executable systems; image previews are reused through `partials/skills-project-preview.ejs` with `/css/skills-project-preview.css`. Projects page overrides reset the partial’s tablet grid placement to keep previews inside stacked cards without changing the Skills layout. No dependencies or backend endpoints were added. The shared header navigation points Projects to `/projects` and applies `aria-current="page"` through the existing navigation-link partial.

## Project data

Add new projects only in `data/skillsProjects.json`; `/projects` iterates every record and computes filter counts automatically. `/skills` continues to feature the first two records. Copy an existing object and retain all properties, using empty strings, empty arrays, or null action URLs for unused content.

Each project declares a unique numeric `id`, `title`, `description`, `status`, `technologies`, `actions`, `categories`, `imageUrl`, and `caseStudy`. Actions declare `type` (`demo` or `source`), `label`, and `url`. Categories use the filter keys documented above.

`imageUrl` is a local public asset path (for example `/images/my-project.png`) or an image URL. Declare it on every project; use `""` when no image is available. The first record currently uses `/images/social-preview.webp`; the second has an empty preview. The shared partial displays a centered image placeholder for empty values. Images have descriptive alt text, lazy loading, and responsive 16:9 sizing. Adding a project requires no template changes or project ID registration.

### Shared project action buttons

Skills in Action and Projects include `partials/skills-project-preview.ejs` once per card to render both the image/placeholder and action buttons as sibling elements. That partial and the case study page both include `partials/project-actions.ejs`, keeping action markup, SVG icons, labels, and unavailable-link behavior consistent. `/css/skills-project-preview.css` contains their shared styling, including icons, colors, button dimensions, mobile sizing, hover/focus states, and unavailable-link behavior. Page styles control grid placement: Projects keeps the image beside the information and actions on desktop and stacks them below 1024px; Skills retains its tablet grid.

### Project case studies

`GET /projects/:id` looks up a record by comparing its numeric `id` as a string to the path parameter and renders `pages/projectCaseStudy.ejs` with Projects navigation active. Unknown IDs fall through to the HTML/JSON 404 handler. Project titles on Projects and Skills in Action link to these pages using URL-encoded IDs. A CSS pseudo-element stretches each title link across its card, preserving native keyboard navigation and normal same-tab navigation; users can still open links in a new tab using native browser controls. Individual action buttons sit above the stretched link so configured external links and unavailable actions retain their behavior. There is no additional client-side JavaScript or data endpoint.

Each project’s nested `caseStudy` object contains `overview` (an array of paragraphs), `keyCapabilities` (an array of strings), `version` (a version string without a leading `v`, or null for Unreleased), and `development` (a development arrangement label). Additional fields within `caseStudy` — `role`, `projectType`, `applicationType`, `runtime`, and `category` — supply the reference design's metadata. Existing title, description, status, technologies, actions, and imageUrl fields supply the remaining project content. Planned project capabilities are explicitly labeled as planned. These records are editorial content, not deployment telemetry.

`/css/projectCaseStudy.css` provides the browser-style preview and metadata strip, two-column overview/details on desktop and tablet, and stacked mobile layout with actions below the preview. Empty image URLs display a placeholder. Shared header/footer partials preserve navigation; null action URLs remain unavailable without hrefs. All project text is escaped through EJS output tags.

## Centralized SEO metadata

`src/config/seo.js` exports the approved page configuration and `getMetadata()`. Controllers request metadata for each primary page; case studies override the project title, description, and canonical path using trusted project records. Application locals provide Home metadata as a fallback for views without explicit metadata. Error entries supply distinct titles, descriptions, and `noindex, nofollow`.

`partials/head.ejs` renders charset, viewport, one title/description/robots tag, optional canonical URL, Open Graph tags, and Twitter/X cards with escaped EJS output. Page templates retain their existing stylesheets, fonts, favicon, and scripts, so layouts and asset loading are preserved. No dependency or client-side metadata layer is introduced.

`SITE_URL` is an optional validated HTTP(S) origin read at startup; canonical paths are fixed configuration values or project IDs, independent of request hosts and query strings. A missing origin omits canonical/og:url tags. The default social image is the existing hero image when an origin is configured; `SEO_IMAGE_URL` overrides it with an HTTP(S) URL or a relative path, and `SEO_IMAGE_ALT` sets its description. Relative images require `SITE_URL`; invalid configuration fails at startup. Image tags are omitted when no image URL can be configured. Configure the real public origin and review the image before production deployment.


### Homepage hero entrances

The homepage loads `/css/motion.css` for reusable fade-up/fade-in keyframes and the `.motion-enter` utility. `/css/homepage.css` assigns reading-order stagger positions to the availability tag, headline, responsive description, and CTA group, and selects existing motion tokens for desktop, tablet, and mobile. The content sequence finishes in approximately 1.15 seconds on desktop and 0.99 seconds on tablet and mobile. Hero entrances use standard easing for a more gradual reveal. The desktop sequence is an intentional exception to the preferred subsecond guideline, allowing the entrance to be noticed without blocking interaction. The decorative image pseudo-element uses a gradual standard-eased fade, using a separate responsive duration (1.75 seconds on desktop and 1.5 seconds on tablet), to its existing resting opacity and remains hidden on mobile; its mask and placement are unchanged.

Entrances are CSS-only, run once on page load, and do not replay on scrolling. Resting content is visible without the motion stylesheet, and JavaScript is not required. Keyboard focus bypasses entrance opacity and translation while preserving focus indicators. Reduced motion disables new entrances and button movement. CTA buttons retain their variants, destinations, and hover colors/glow, with token-based lift on hover-capable fine-pointer devices and press scaling for mouse/touch; group entrances and button interactions use separate elements. Existing availability pulse and decorative grid behavior are preserved. Home’s technology highlight and Contact’s “Something Great.” share the single-layer, text-clipped blue/white gradient in `/css/motion.css`, sweeping left to right on the same duration token without letter movement or duplicate text. Reduced motion, forced colors, and unsupported text clipping retain static readable text. Contact also uses the shared motion stylesheet and observer for its own entrances; no extra scroll controller or dependency is added.


### Projects entrances and interactions

Projects loads `/css/motion.css` and `/js/motion.js` to reveal the opening Projects title, then its paragraph, and independently stagger the category filters once per page load, as their `data-motion-group` enters the viewport. A shared IntersectionObserver adds `.motion-enter` to `data-motion-item` children with capped stagger order, then stops observing the group. Nested groups own only their nearest items, so the opening text and filter sequences stay independent. Animation completion/cancellation removes entrance classes. Each project card is also its own observed group/item, fading upward as a complete unit once when it enters view. Technology tags have no separate entrance animation. Filtering clears an active card entrance before hiding it, preventing replays for cards already revealed. The final Engineering Philosophy section uses the same observer to introduce its label, heading, and description in reading order, once when the section enters view. The principles grid is a separate observed group: its three cards stagger into view in reading order when the grid enters the viewport. The grid container stays stationary, and individual card hover effects are preserved. Projects-specific CSS selects existing duration, distance, and stagger tokens, with shorter timing on mobile. Unrevealed groups remain visible by default; reduced motion and unavailable observer support skip entrances. Changing to reduced motion clears active entrances immediately.

Card hover reveals a background underline beneath the project title, preserving the stretched-link hit area and existing hover colors. Keyboard focus reveals the same underline with the original focus outline; reduced motion applies the underline immediately. CTA colors, variants, shadows, icons, and unavailable-link behavior are retained. Projects-only overrides retain the small lift on fine-pointer hover devices and add token-based press scaling, including visual feedback on unavailable placeholders by design; no destinations or keyboard stops are added. Movement is disabled under reduced motion. Shared CTA styles on Skills and case studies are unchanged; no new dependencies or API changes are introduced.


### Skills page motion

Skills reuses `/css/motion.css` and `/js/motion.js` with the same responsive duration, movement, and stagger tokens as Projects. The hero title and description enter in reading order, with core-technology pills as an independent staggered group. Each section’s eyebrow, heading, and description form a separate observed group. Capability cards, workflow stages, and experience cards stagger in their respective groups when those groups enter the viewport; the workflow callout and each Skills in Action project card are observed individually. All entrances run once, then release their animation classes so existing hover effects continue normally. Tags inside cards have no separate entrance animation.

Skills in Action project titles use the same background underline reveal on card hover and title keyboard focus as Projects, retaining stretched-link hit areas, destinations, and focus outlines. CTA variants and interactions remain unchanged. Reduced motion skips entrances and makes underline feedback immediate; content stays visible without JavaScript or observer support. No layout, content, font, palette, dependency, or API changes are introduced.


### About page motion

About loads `/css/motion.css` and `/js/motion.js`, reusing Projects/Skills entrance duration, movement, and stagger tokens with shorter timing on mobile. The opening eyebrow and narrative introduce the professional background; the profile body is observed separately and drops into place from above the viewport using a negative vertical offset and standard easing, with a shorter duration on mobile. Its shell and terminal header remain stationary; existing profile overflow clipping contains the moving body. Section headings reveal in reading order. Each journey card enters individually from alternating sides outside the viewport without moving the timeline line or markers (first from the left, then right). The shared offscreen-distance token supplies viewport-width travel, with standard easing and a longer duration for the journey alone, shortened on mobile. This stronger motion is an explicitly requested exception to restrained travel; About’s full-width main element clips horizontal overflow at the viewport without creating a scroll container. Reduced motion still skips the entrance entirely. Philosophy paragraphs and the principles panel reveal in their own groups, and the three interest cards stagger when their grid enters view. The final section reveals its copy and action group independently, keeping focused controls immediately visible. Its CTA buttons add token-based lift on hover-capable fine-pointer devices and immediate press scaling for mouse/touch, disabled under reduced motion. The résumé link is keyboard-accessible and opens the shared PDF in a new tab; existing button colors and variants remain unchanged.

All entrances are one-time progressive enhancements with reduced-motion and JavaScript/observer fallbacks. Existing hover feedback, timeline pulse, button variants, navigation destinations, content, layout, and the white role text with gradient technology highlight are preserved. No new repeating effects, libraries, or API changes are introduced.


### Contact page motion

Contact reuses `/css/motion.css` and `/js/motion.js` for one-time, low-intensity entrances. Its heading precedes the introduction; each channel card is observed independently, and the availability heading/description and preference tiles reveal in their respective groups. Duration tokens match Projects and Skills, with extra-small travel and fast staggering to keep contact information prompt. Mobile uses the moderate duration token. No card contents receive duplicate nested entrances.

The existing white text shimmer, channel-link styling, focus outlines, destinations, and unavailable states are preserved. Hover feedback requires both hover and fine-pointer capability. Reduced motion skips entrances, keyboard focus bypasses entrance delays, and JavaScript/observer fallbacks leave all content available. There are no new dependencies or API changes.


### Email card navigation and clipboard

The configured email address is a single public contact value in `data/contact.json`. The email card uses a native `mailto:` anchor whose pseudo-element stretches across the card. The displayed address remains selectable, and a sibling copy button sits above the stretched link; no button is nested in an anchor. Configured LinkedIn and GitHub links also stretch across their cards and open in a new tab using `target="_blank"` and `rel="noopener noreferrer"`, with a screen-reader announcement of the new-tab behavior. Missing email configuration retains the existing unavailable-card fallback.

`/js/contact.js` progressively enables the initially hidden copy control. It uses `navigator.clipboard.writeText`, prevents copy clicks from activating mailto, guards concurrent writes, and keeps keyboard focus on the button. Success swaps the copy icon for a checkmark and announces “Copied!” through a polite, atomic status region; a two-second timer restores the icon and clears feedback. Repeated copies restart that timer. Unsupported or denied clipboard access displays “Copy failed” with a screen-reader hint to select the address manually, then clears feedback after two seconds. Mailto remains available without JavaScript. Copy control styles are email-specific, retain existing colors and focus patterns, provide a touch-sized target, and reuse fast/standard motion tokens with reduced-motion support. No new backend route, dependency, or message delivery service is introduced.


### Résumé PDF

`src/public/documents/nicholas-taylor-resume.pdf` is served by the existing static middleware as `application/pdf`. Replacing this file updates the header, mobile-menu, and About CTA together; its contents are not independently verified by this documentation audit. All links share the URL defined in `data/navigation.js`, use native new-tab navigation and accessible PDF labels, and leave download controls to the browser’s PDF viewer. No new route, package, or JavaScript handler is required.
