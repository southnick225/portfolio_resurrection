# Portfolio Resurrection

A developer portfolio intended to showcase software engineering experience, technical skills, and full-stack projects. Built around an Express backend with EJS as the server-rendered presentation layer.

**Status:** The homepage, Projects, project case studies, Skills, About, and Contact pages are implemented with responsive EJS layouts and accessible motion. Contact/profile links and résumé navigation are configured; project demo/source actions remain unavailable. Render deployment has not been verified.

## Tech stack

| Technology | Current usage |
| --- | --- |
| Node.js | Runtime; Node.js 24 selected in `.nvmrc` for local development. |
| JavaScript | ES modules (`"type": "module"`). |
| Express | HTTP server framework; manifest range `^5.3.0`, lockfile version `5.3.0`. |
| EJS | Configured template engine; manifest range `^7.0.2`, lockfile version `7.0.2`. Renders all page routes, shared partials, and HTML error pages. |
| HTML and CSS | Responsive page/component styles, theme and motion tokens, and reusable EJS partials. |
| npm | Dependency management and development scripts. |

Design mockups use Tailwind CSS through a CDN. Tailwind is not an installed application dependency.

## Implemented functionality

- `GET /projects/:id` renders a responsive project case study from `data/skillsProjects.json`, with overview, preview, project details, technologies, capabilities, and configured external actions. Entire project cards on `/projects` and in Skills in Action on `/skills` link to their case studies, while Live Demo and GitHub Source remain separate actions.

- `GET /projects` renders the responsive projects showcase with projects from `data/skillsProjects.json`, shared image previews, category filters, and engineering principles. Desktop content is shared across tablet and mobile; project demo/source destinations remain unconfigured, and status labels are presentation content rather than deployment verification. The shared header marks Projects current.
- `GET /contact` renders a responsive contact hero, Email/LinkedIn/GitHub cards, and an availability panel based on the desktop, tablet, and mobile contact designs. Shared navigation and the homepage Contact Me button link to the page. Configure the email channel’s `address`, other channel URLs/labels, and availability copy in `data/contact.json`. The email card supports mailto navigation and a separate copy button with two-second feedback; null URLs on other channels render unavailable links. No contact form or message delivery service is implemented.

- `GET /skills` renders the Technologies & Capabilities hero with a subtle blue-to-cyan glow and four Engineering Capabilities cards. Capability cards use two columns on desktop/tablet and stack on mobile. Modern Development Workflow presents five stages and an AI-assisted workflow callout. Experience Beyond the Code adds four background cards with skill tags. Skills in Action renders two project cards with technology tags, image previews, and Live Demo/GitHub Source buttons that remain unavailable until their URLs are configured.
- Header, mobile-menu, and About résumé CTAs share `/documents/nicholas-taylor-resume.pdf`, configured in `data/navigation.js`, and open it in a new tab. Replace `src/public/documents/nicholas-taylor-resume.pdf` to update the served document without changing the links.
- `GET /about` renders the responsive professional-background hero with introductory copy and a terminal-style profile card. Desktop styling is shared across screen sizes; My Journey adds a five-milestone career timeline; How I Approach Engineering adds a philosophy panel and three core principles; Beyond the Code adds three personal-interest cards; What I’m Building Today presents current goals and project/résumé actions. The About page includes the shared responsive footer.
- `data/skillsProjects.json` supplies all Projects page records and the first two Skills in Action records. Each record has a `categories` array for Projects filters; statuses are reference copy, not verified deployment state. Add projects only in this JSON file by copying an existing record, retaining every field, and updating its content. Set `imageUrl` to a public URL path or image URL, or leave it empty for a placeholder. The first project uses `/images/social-preview.webp`; see [Project data](docs/architecture.md#project-data) for its fields.

- `GET /` returns HTTP 200 with an EJS-rendered homepage with a responsive hero.
- Desktop and tablet share an 80px header; mobile uses a 64px header below 768px with an accessible dropdown.
- The shared header provides Home, Projects, Skills, About, Contact, and Résumé navigation. Local WebP assets supply the desktop/tablet avatar and mobile portrait.
- Homepage hero with an availability badge, headline, responsive description, View Projects (`/projects`) and Contact Me (`/contact`) actions, a decorative image, and animated grid background. No featured-project section or engineering metrics are currently rendered.
- Shared responsive footer on all pages, with branding, GitHub/LinkedIn profile links sharing the Contact page configuration and opening in new tabs, and a dynamic copyright year on desktop and tablet. Fixed mobile navigation links Overview (`/`), Projects (`/projects`), Stack (`/skills`), About (`/about`), and Connect (`/contact`), highlighting the current page.
- Shared motion tokens and CSS entrance utilities support one-time scroll reveals on Projects, Skills, About, and Contact; reduced motion and unsupported APIs retain usable content. See [motion implementation](docs/architecture.md#homepage-hero-entrances) for page details.
- JSON and URL-encoded request body parsing.
- Static assets served from `src/public`, including theme/header CSS and `/js/header.js`.
- Unmatched requests render a 404 page; centralized error middleware renders a generic 500 page. Clients requesting JSON retain the existing error payloads. All errors use `noindex, nofollow`.
- Configurable server port and server startup error handling.

## Architecture

```text
.
├── server.js                 # Starts the HTTP listener
├── src/
│   ├── app.js                # Express setup, middleware, router mount, and error handler
│   ├── routes/index.js       # Page routes and catch-all 404 registration
│   ├── controllers/pageController.js # Page rendering, data lookup, and 404 response
│   ├── views/pages/          # Six server-rendered page templates
│   ├── views/partials/       # Shared head, header/footer, links, previews, and icons
│   ├── config/seo.js         # Page metadata and configured URL helpers
│   ├── views/404.ejs          # Not-found page
│   ├── views/500.ejs          # Server-error page
│   └── public/               # Page/component CSS, browser scripts, images, and résumé PDF
├── data/                     # Navigation, project records, and contact/profile configuration
├── test/                     # Metadata, contact/social markup, and résumé HTTP checks
├── docs/designs/              # Design guide and desktop/tablet/mobile HTML + PNG references
├── package.json
├── package-lock.json
└── LICENSE
```

The app is exported separately from the server entry point. The app mounts `src/routes/index.js` with a single `app.use()` after static middleware. The router delegates page rendering, project lookup, and the catch-all 404 response to `src/controllers/pageController.js`. Global error handling remains in `src/app.js`; no service layer is needed for the static JSON data. EJS renders templates from the module-relative `src/views` directory. Page templates reuse shared head/header/footer partials. `app.locals.navigationLinks` supplies navigation; `app.locals.socialLinks` looks up GitHub/LinkedIn URLs from `data/contact.json` for the footer and About page. Sora and Geist load through Google Fonts, with sans-serif fallbacks; application styling uses plain CSS.

## Installation and local development

Prerequisites: Node.js 24 and npm. If you use nvm, run `nvm install` and `nvm use` from the project root to install and select the version in `.nvmrc`.

TODO: Add the repository URL. Clone the repository, then run these commands from its root:

```sh
npm ci
```

Create a local `.env` file containing:

```dotenv
PORT=3000
```

Then start development mode:

```sh
npm run dev
```

Open `http://localhost:3000` to see the homepage. Use your configured port if different.

## Environment configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | Port used by the HTTP listener. |
| `SITE_URL` | Unset | Production HTTP(S) origin, such as `https://your-domain.example`; enables canonical and Open Graph URLs. No path, credentials, query, or fragment. |
| `SEO_IMAGE_URL` | `/images/hero_section_image.webp` when `SITE_URL` is set | Absolute HTTP(S) sharing-image URL or a path resolved against `SITE_URL`. |
| `SEO_IMAGE_ALT` | Professional name and title | Accessible description of the sharing image. |

`npm run dev` loads `.env` through Node's `--env-file` option and watches for changes. Create the file before running this command; `.env` is ignored by Git.

`npm start` reads the process environment and does **not** automatically load `.env`. For example, in a POSIX shell:

```sh
PORT=3000 npm start
```

## Available scripts

| Command | Script | Purpose |
| --- | --- | --- |
| `npm start` | `node server.js` | Start the server. |
| `npm run dev` | `node --env-file=.env --watch server.js` | Load local configuration and restart on file changes. |
| `npm test` | `node --test` | Run Node's built-in test runner. |

No build or lint script is defined.

## Testing

```sh
npm test
```

`npm test` verifies server-rendered metadata for all five primary routes and both project case studies, canonical URL normalization, duplicate tags, HTML/JSON errors, indexing directives, escaping, fallback metadata, HEAD requests, and static CSS delivery. Résumé tests verify PDF delivery and the shared new-tab links. Contact tests verify mailto markup, the separate accessible copy button, missing-address fallback, other-card preservation, and consistent external social links across Contact, About, and the footer. Clipboard interaction and motion behavior require browser verification; they are not exercised by these Node tests. Tests use a local HTTP server and a reserved example origin; no live deployment is contacted.

With the server running, manually check:

```sh
curl -i http://localhost:3000/
curl -i http://localhost:3000/nonexistent
curl -i http://localhost:3000/css/theme.css
```

Expected results: HTTP 200 with HTML containing the Nick Taylor header for `/`; HTTP 404 with an HTML error page for the unknown route (or `{"message":"Route not found"}` with `Accept: application/json`); and HTTP 200 with CSS for the theme asset. Adjust the port if needed.

Page-specific metadata is configured in `src/config/seo.js` and rendered through `src/views/partials/head.ejs`. Set `SITE_URL` in Render’s environment to the final public origin. Without it, canonical/`og:url` tags are omitted rather than advertising a placeholder domain. Relative sharing images also require `SITE_URL`; an absolute `SEO_IMAGE_URL` works independently. Review the existing default hero image or supply a dedicated social preview image before launch.

## Planned functionality and deployment

The primary portfolio pages and navigation are implemented. Project demo/source URLs remain unconfigured; the second project record is explicitly planned/in development. Design references in [docs/designs](docs/designs/) guide styling but do not establish implemented functionality.

Render is the intended hosting platform; deployment configuration and a live deployment have not been verified.

- TODO: Document Render deployment configuration and setup.
- TODO: Add the verified deployment URL.

## License

[MIT License](LICENSE) — Copyright (c) 2026 Nick Taylor.

The existing `package.json` still declares `ISC`. TODO: Reconcile that metadata with the MIT license file.
