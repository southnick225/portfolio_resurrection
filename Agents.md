
# Project Agent Instructions

## 1. Project Overview

This project is a professional developer portfolio built
with Node.js, Express, and EJS.

The portfolio showcases my software engineering
experience, technical skills, and full-stack projects.

The application uses server-side rendering and is
intended for production deployment on Render.

## 2. Technology Stack

- Runtime: Node.js
- Backend Framework: Express.js
- Template Engine: EJS
- Language: JavaScript
- Frontend: HTML, CSS, JavaScript
- Package Manager: npm
- Version Control: Git and GitHub
- Hosting: Render

Inspect package.json and the existing project files
to determine installed dependencies and versions.

Do not introduce new frameworks or dependencies
without explaining why they are necessary.

## 3. Architecture Guidelines

Maintain the project's existing architecture.

Follow established folder structures and naming
conventions.

Keep responsibilities separated:

- Routes: Define endpoints and attach middleware.
- Controllers: Handle HTTP requests and responses.
- Services: Encapsulate reusable business logic.
- Middleware: Handle cross-cutting request concerns.
- Views: Render presentation using EJS.
- Public: Store static assets and client-side scripts.

Do not introduce unnecessary abstraction layers.

Prefer small, focused, maintainable modules.

## 4. JavaScript Standards

- Use modern JavaScript syntax supported by the
  project's configured Node.js version.
- Follow the existing module system
  (CommonJS or ES Modules).
- Prefer const over let when reassignment
  is unnecessary.
- Avoid var.
- Use async/await for asynchronous operations.
- Handle asynchronous errors appropriately.
- Avoid duplicated logic.
- Use descriptive variable and function names.
- Keep functions focused on one responsibility.

Do not rewrite working code solely for stylistic
preferences.

## 5. Express Guidelines

- Keep route handlers concise.
- Use controllers when request logic becomes complex.
- Use services for reusable business logic.
- Validate and sanitize untrusted input appropriately.
- Use centralized error handling where appropriate.
- Never expose stack traces or sensitive internal
  information to production users.
- Do not hardcode secrets or credentials.

## 6. EJS and Frontend Guidelines

- Preserve the server-rendered EJS architecture.
- Reuse existing partials and layout patterns.
- Maintain responsive layouts.
- Use semantic HTML.
- Follow accessibility best practices.
- Preserve the established design system.
- Avoid unnecessary client-side JavaScript.
- Do not introduce Angular, React, or other frontend
  frameworks into this portfolio without approval.

## 7. Security Guidelines

- Store secrets in environment variables.
- Never commit .env files or credentials.
- Validate user-controlled input.
- Escape untrusted output appropriately.
- Avoid introducing XSS vulnerabilities.
- Use secure HTTP headers where applicable.
- Avoid exposing sensitive data in logs.

## 8. Testing and Verification

Before completing a task:

1. Review the relevant existing code.
2. Implement the smallest reasonable change.
3. Run applicable tests and linting commands
   defined in package.json.
4. Check for regressions where practical.
5. Report any tests that could not be executed.

Do not claim tests passed unless they were run.

## 9. Git and Version Control

Use Conventional Commits when suggesting
commit messages.

Examples:

feat: add portfolio project filtering
fix: resolve mobile navigation issue
refactor: extract contact form validation
style: improve project card spacing
docs: update project documentation
test: add contact controller tests

Do not commit or push changes unless explicitly
requested.

Do not modify unrelated files.

## 10. Agent Workflow

Before making changes:

1. Inspect relevant project files.
2. Understand existing implementation patterns.
3. Identify dependencies and affected components.
4. Explain the approach for substantial changes.

During implementation:

1. Prefer minimal, focused changes.
2. Preserve existing behavior unless instructed.
3. Follow project conventions.
4. Avoid unnecessary dependencies.
5. Do not perform unrelated refactoring.

After implementation:

1. Summarize the changes.
2. List modified files.
3. Describe verification performed.
4. Identify any remaining issues or risks.

## 11. Decision-Making Rules

- Prefer maintainability over cleverness.
- Prefer simplicity over premature abstraction.
- Follow existing patterns before introducing new ones.
- Ask before making significant architectural changes.
- Explain meaningful tradeoffs.
- Never silently remove existing functionality.

## 12. Developer Preferences

- Primary development environment: VS Code.
- Favor clean, production-quality code.
- Keep explanations concise but educational.
- Explain important architectural decisions.
- Help maintain my understanding of the codebase.
- Prioritize portfolio quality and employer readability.

## 13. MCP Tool Usage

### General Guidelines
- Use available MCP tools when they materially improve implementation accuracy, testing, debugging, or documentation.
- Prefer tools that are already configured and available.
- Do not invoke MCP tools unnecessarily for trivial tasks.
- If an MCP server is unavailable, continue using available alternatives and report any relevant limitations.
- Never expose credentials, secrets, or sensitive application data through MCP tools.

### Context7 — Library Documentation
- Use Context7 when implementing unfamiliar APIs, verifying framework-specific behavior, or working with version-sensitive dependencies.
- Prioritize documentation matching the versions installed in package.json.
- Use Context7 to verify current Angular, Node.js, Express, and other relevant library APIs when applicable.
- Do not introduce new dependencies or architectural patterns solely because they appear in documentation.
- Prefer official documentation and existing project conventions when resolving conflicts.

### Playwright — Browser Verification
- Use Playwright MCP when browser-based verification would materially improve confidence in a change.
- Verify affected pages, navigation, forms, and user interactions when appropriate.
- Check for relevant browser console errors and failed network requests.
- Test responsive layouts at representative desktop, tablet, and mobile viewport sizes when UI changes warrant it.
- Do not claim browser verification was completed unless the browser tests actually ran.
- Do not modify production data or perform destructive actions during browser testing.
- Report failed checks and any verification that could not be completed.

### Task Completion
- Determine whether Context7 documentation lookup or Playwright browser verification is warranted for the task.
- Use the appropriate tools when available and beneficial.
- Summarize relevant findings, verification results, and unresolved issues.
- Do not create Git commits unless explicitly requested.

## 14. Documentation Maintenance

### General Rules
- Treat project documentation as living documentation that must remain synchronized with the implemented codebase.
- Review documentation impact whenever implementing features, modifying architecture, changing APIs, updating dependencies, or changing configuration.
- Update affected documentation as part of the same task as the corresponding code changes.
- Do not modify documentation for trivial changes that do not affect documented behavior.
- Document only implemented functionality. Clearly distinguish planned features from completed functionality.
- Preserve existing documentation structure and avoid unnecessary rewrites or duplication.
- Never include secrets, credentials, API keys, or sensitive configuration values.
- Do not create speculative documentation for components, endpoints, or functionality that do not exist.

### README.md
Maintain README.md as the primary entry point for developers, reviewers, and potential employers.

Update it when changes affect:
- Project overview or major features.
- Technology stack or significant dependencies.
- Installation, configuration, and environment setup.
- Development, build, testing, or deployment commands.
- High-level architecture or application capabilities.
- Live demo URLs and project status.

Keep the README concise and link to detailed documentation rather than duplicating it.

### docs/architecture.md
Maintain architecture.md as the technical reference for the application's implemented architecture.

Update it when changes affect:
- Application structure, layers, or module responsibilities.
- Frontend and backend architectural patterns.
- Component, service, controller, or middleware responsibilities.
- Data flow, state management, and application communication.
- Authentication, authorization, or security architecture.
- Database design and persistence strategies, when applicable.
- Significant architectural decisions and tradeoffs.
- Integrations with external services.

Explain important architectural decisions and their rationale.
Do not document hypothetical components or architectural patterns as implemented.

### docs/api.md
Maintain api.md as the reference for implemented application APIs.

Update it when changes affect:
- API endpoints, HTTP methods, or routes.
- Request parameters, headers, and bodies.
- Response structures and HTTP status codes.
- Authentication and authorization requirements.
- Validation rules and error responses.
- API versioning or breaking changes.

For each documented endpoint, include its purpose, method, path, required inputs, and expected responses.

If the project does not expose an API, explicitly state that in docs/api.md and do not invent endpoints.

### Task Completion
Before completing a development task:
1. Determine whether README.md, docs/architecture.md, or docs/api.md require updates.
2. Update only the affected documents.
3. Verify that documentation accurately reflects the implemented code.
4. Include documentation changes with the related implementation changes.
5. Report which documentation files were updated, or state that no documentation changes were necessary.

Do not automatically create Git commits unless explicitly requested.

## 15. Motion Design System

### Design Intent and Scope

- Keep motion restrained, purposeful, and consistent with the portfolio's professional, technical identity. Support hierarchy and interaction without distracting from content.
- Prioritize usability, accessibility, and performance; preserve content, layout, typography, and colors.
- Use the simplest effective pattern: subtle entrances, grouped reveals, hover lifts, link and button feedback, or state transitions for navigation, forms, disclosures, and graphics. Do not animate every element.
- Keep Home, Projects, and Skills moderate in intensity, About low to moderate, and Contact, header, and footer low. These are directions, not mandatory effects.
- Apply these requirements to requested work; do not retroactively alter existing effects or animate unrelated sections.

### Sources of Truth and Engineering Constraints

- `src/public/css/theme.css` is the single source of truth for motion tokens: `--motion-duration-*`, `--motion-ease-*`, `--motion-distance-*`, `--motion-stagger-*`, and `--motion-scale-*`. Reuse these values rather than duplicating numerical definitions in documentation, CSS, or JavaScript. Define any necessary new tokens there and explain exceptions.
- Existing CSS and JavaScript implementations are the source of truth for behavior. Inspect affected components before extending them:
  - `src/public/css/motion.css` provides reusable CSS entrance keyframes and the `.motion-enter` utility. Homepage sequence order and responsive token combinations live in `src/public/css/homepage.css`. `src/public/js/motion.js` provides one-time observed group entrances through `data-motion-group` and `data-motion-item`, currently used on Projects, Skills, About, and Contact.
  - `src/public/css/skills-project-preview.css` provides shared project-action transitions.
  - `src/public/css/header.css` and `src/public/js/header.js` own menu-icon transitions and navigation visibility/focus behavior; `src/public/css/footer.css` owns footer transitions.
  - `src/public/css/hero-grid.css` and `src/public/js/hero-grid.js` own the decorative hero grid, including visibility, reduced-motion, and lifecycle handling. Its observer is not a general scroll-reveal utility.
  - Page styles under `src/public/css/` own their local effects; `src/public/js/projects.js` owns filter visibility and announcements, not animated filtering.
- Prefer native CSS and vanilla JavaScript. Third-party animation dependencies require explicit approval.
- Centralize reusable keyframes, utilities, and behavior within the existing structure; use reusable classes or declarative data attributes in EJS. Keep page-specific behavior separate and avoid duplicated controllers.
- For future scroll reveals, prefer a shared `IntersectionObserver`, reveal once per page load, and stop observing completed elements. Avoid scroll listeners and repeated DOM measurements.

### Choreography and Responsive Behavior

- Follow reading order, introduce headings before supporting content, and coordinate small groups with capped stagger delays.
- Keep hero sequences brief and above-the-fold content prompt. Never block interaction while motion completes.
- Reuse existing responsive breakpoints. Reduce movement, duration, stagger, and decorative activity on smaller screens; preserve immediate interaction and smooth scrolling.
- Gate hover-specific effects by input capability using `(hover: hover)` and `(pointer: fine)`; provide touch feedback and equivalent keyboard interaction.

### Accessibility and Performance

- Respect `prefers-reduced-motion`: disable or substantially simplify nonessential motion while preserving equivalent content and functionality.
- Use progressive enhancement. Content must remain visible and usable when JavaScript fails, is disabled, or required APIs are unavailable; do not hide it unconditionally during initialization.
- Preserve keyboard navigation, visible focus, and focus management. Hidden controls must not remain unintentionally focusable; important information must not depend on hover or animation.
- Prefer `transform` and `opacity`. Avoid layout-affecting animation, expensive animated shadows/filters/blur, global `transition: all`, and permanent or indiscriminate `will-change`.
- Prevent layout shifts, horizontal overflow, artificial delays, and regressions to LCP, CLS, or INP. Adapt to device performance rather than assuming a fixed frame rate.
- Unless explicitly requested and approved, avoid scroll hijacking or forced scrolling, custom cursors, excessive bouncing/spinning/elasticity, aggressive parallax or zoom, distracting infinite effects, excessive simultaneous animation, artificial loaders, and blocking page transitions. Accessibility and content visibility remain requirements.

### Implementation Status and Future Specifications

The token vocabulary exists, but existing effects still contain local timing, easing, and movement values. The hero grid and several page effects recur decoratively. These are inconsistencies to review when those effects are in scope, not authorization to change them now.

Homepage hero entrances, stagger order, and responsive token combinations are implemented in `src/public/css/motion.css` and `src/public/css/homepage.css`. Projects, Skills, About, and Contact use the shared observer with responsive token combinations in their corresponding page stylesheets. Page-specific section and card reveals are implemented. Their current behavior is defined by the shared utilities and page stylesheets. Preserve the following guidance for additional reveal variants; it is not a description of every existing animation:

- Desktop reveals: approximately 450ms; translation 16–24px; stagger 80–100ms.
- Tablet reveals: 350–450ms; translation 12–16px; stagger 60–80ms.
- Mobile reveals: approximately 350ms; translation 8–12px; stagger approximately 60ms. Avoid heavy parallax and continuous decorative motion.
- Keep coordinated hero entrances preferably under one second and card hover lifts typically within the extra-small distance token.

These additional reveal combinations are not all encoded as reusable presets; some intermediate distances are not existing tokens. When implementing them, centralize any required values in `src/public/css/theme.css` and replace these pending numerical specifications with references. Approved patterns are options, not claims of existing infrastructure.

### Incremental Implementation Workflow

1. Inspect the requested section's markup, styles, behavior, and relevant shared infrastructure; identify missing tokens or utilities before replacing specifications with references.
2. Select the simplest appropriate pattern and reuse tokens and behavior. Limit changes to that section and necessary shared infrastructure, preserving the visual identity and existing functionality.
3. Implement responsive, progressively enhanced, accessible behavior within the constraints above.
4. Validate desktop, tablet, mobile, relevant input/focus states, reduced motion, and JavaScript/API fallbacks where affected; check console/network errors when browser testing is warranted.
5. Report behavior, modified files, verification, and exceptions or remaining gaps. A section-specific request never authorizes whole-site animation.
