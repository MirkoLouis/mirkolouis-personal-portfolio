# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Changed
-   **Projects**: Corrected the Document Tracking System, Recruitment Selection Process and Pounce descriptions and stacks to match their code.
-   **Stack**: Added TypeScript, FastAPI and PostgreSQL; removed SQLite.
-   **More on GitHub**: OpenFlow is hidden until it is ready.

## [3.0.0] - 2026-11-01

### Changed
-   **Rebuild**: Replaced the Express + Handlebars server with a static Astro site deployed on Vercel.
-   **Theme**: Removed the MW2/Lilith theme, its background image and effects. New light theme with the Fresh Sky (`#00A7E1`) accent, Inter for text and Inconsolata Nerd Font for projects and icons (both self-hosted subsets).
-   **Contact**: Replaced the non-functional form with email, LinkedIn and GitHub links.

### Added
-   **Intro section**: Tilted, endlessly scrolling screenshot background (placeholders until screenshots are added), static under reduced motion.
-   **Projects**: Curated featured projects (public, private or client work) merged with live GitHub stats, plus a "More on GitHub" list of the 10 most recently pushed repos that fades out and expands.
-   **Stack**: Technologies grouped by layer with Nerd Font icons.
-   **Caching**: GitHub is contacted once per build; a daily scheduled rebuild refreshes the data; local dev uses a 24 h disk cache; GitHub failures never fail the build.
-   **Tooling**: Nix flake dev shell (Node 24, font tooling), Vitest unit tests, GitHub Actions CI and daily rebuild workflow.

## [2.0.0] - 2025-12-15

### Added
-   **API Caching**: Implemented an in-memory caching strategy for the GitHub API requests. The project data is now fetched only once on server startup, preventing API rate-limit errors during development with `nodemon`. This significantly improves performance and stability.
-   **Configuration**: Updated `.gitignore` to include patterns for potential cache files.

### Changed
-   **Architecture**: Refactored `routes/index.js` to separate the data-fetching logic from the request-handling logic.

## [1.9.2] - 2025-12-15

### Added
-   **Git Ignore File**: Created a `.gitignore` file to ignore commonly ignored files and folders in a Node.js project, including `GEMINI.md`.

## [1.9.1] - 2025-12-15

### Fixed
-   **Icon Alignment**: Fixed an issue where the "Merit Badge" icons were off-center by changing their CSS `display` property from `inline-flex` to `flex`.

## [1.9.0] - 2025-12-15

### Changed
-   **CSS Refactor**: Removed `min-height: 100vh;` from the general `section` rule and applied it specifically to the `#home` section. This ensures only the home section spans the full viewport height, allowing other sections to adjust dynamically.

## [1.8.0] - 2025-12-15

### Changed
-   **Layout Enhancement**: Added a visible red column splitter and increased the horizontal gap (`gx-5`) between the "Loadouts" and "Merit Badges" sections for improved visual separation.

## [1.7.1] - 2025-12-15

### Changed
-   **Layout Tweak**: Adjusted the column split for the "Loadouts" and "Merit Badges" section to be an equal 50/50 layout on large screens for better visual balance.

## [1.7.0] - 2025-12-15

### Changed
-   **Layout Refactor**: Combined the "Loadouts" and "Merit Badges" sections into a single, two-column responsive layout to improve spacing and user experience.
-   **Styling Fix**: Corrected the vertical alignment of the icons in the "Merit Badges" section by applying Bootstrap flexbox utilities.
-   **Code Cleanup**: Removed the now-redundant `merit_badges.hbs` partial file and integrated its logic directly into `index.hbs`.

## [1.6.0] - 2025-12-15

### Added
-   **New Section: "Merit Badges"**: Added a new section for soft skills, styled as a grid of medals using Bootstrap Icons.
-   **New Section: "Service Record"**: Added a new section for education and history, styled as a vertical campaign timeline.
-   **New Footer: "Extraction Point"**: Replaced the previous footer with a new themed design, including social links.
-   **New CSS**: Added specific styles for the timeline, medal icons, and the new footer to `public/css/style.css`.
-   **Dependencies**: Added the Bootstrap Icons CDN to `layout.hbs` to support the new icons.

## [1.5.0] - 2025-12-15

### Added
-   **Repository Filtering**: Implemented a feature to exclude specific repositories from the "Field Ops" section. A hardcoded exclusion list (`reposToExclude`) has been added to `routes/index.js` to filter the projects fetched from the GitHub API.
-   **Documentation**: Updated `PROJECT_OVERVIEW.md` to explain how to modify the repository exclusion list.

## [1.4.0] - 2025-12-15

### Added
-   **Dynamic Projects Section**: Integrated the GitHub API to dynamically fetch and display your public repositories in the "Field Ops" section.
    -   Installed `axios` to handle API requests.
    -   Updated the main route to asynchronously fetch repo data before rendering.
    -   Modified the `index.hbs` template to loop through the fetched projects and generate cards dynamically.
-   **Documentation**: Updated `PROJECT_OVERVIEW.md` to explain the new API integration and dynamic rendering process.

## [1.3.0] - 2025-12-15

### Added
-   **Development Workflow**: Installed `nodemon` as a dev dependency and added an `npm run dev` script to automatically restart the server on file changes, fixing browser caching issues during development.
-   **Documentation**: Updated `README.md` to include instructions for the new `dev` script.

## [1.2.0] - 2025-12-15

### Changed
-   **Local Background Image**: Switched the home section's background from a remote URL to a local image path (`/images/lilith-background.jpg`).
-   **File Structure**: Created the `public/images` directory to store local image assets.
-   **Documentation**: Updated `PROJECT_OVERVIEW.md` to reflect the new `images` directory.

## [1.1.0] - 2025-12-14

### Added
-   **JavaScript Particle Effect**: Added a lightweight, custom vanilla JavaScript particle effect to the "Lobby" (Home) section to simulate falling grey and red petals.
    -   Created `public/js/particles.js`.
    -   Added a `<canvas>` element to the home section.
    -   Included the script in the main layout.

### Changed
-   **Improved Readability**: Changed the text color for the title and description in the "Field Ops" project cards to a light grey (`#f0f0f0`) for better contrast and readability against the dark card background.

## [1.0.0] - 2025-12-14

### Added
-   **Initial Project Setup**:
    -   Initialized Node.js project with `npm`.
    -   Installed Express, HBS, and Bootstrap 5.
    -   Created project structure with `app.js`, `routes`, `views`, and `public` directories.
-   **Core Backend**:
    -   Configured Express server in `app.js`.
    -   Set up HBS as the view engine with support for partials.
    -   Created a single route in `routes/index.js` to serve the main page.
-   **Templating**:
    -   Created main `layout.hbs` with Bootstrap 5 integration.
    -   Added `navbar.hbs` and `footer.hbs` as partials.
    -   Built the main `index.hbs` with sections for Home, Loadouts (Skills), Field Ops (Projects), and UAV Recon (Contact).
-   **Theming and Styling**:
    -   Created `public/css/style.css` with the full MW2 'The Haunting' theme.
    -   Implemented the color palette (Void Black, Blood Red, Slate Grey).
    -   Added full-screen hero image with a dark overlay for the Home section.
    -   Styled all sections (Navbar, Loadouts, Field Ops, Contact) according to the theme.
-   **Special Effects (CSS)**:
    -   Implemented CRT scan lines overlay effect.
    -   Implemented "Corruption" glitch effect on hover for text elements.
    -   Implemented pulsing "Status: DEPLOYED" animation.
    -   Implemented "Classified Intel" card style with red glow on hover.
    -   Implemented "Threat Detection" radar with a spinning red sweep line animation for the contact form.
-   **Documentation**:
    -   Created `README.md` with setup and run instructions.
    -   Created `PROJECT_OVERVIEW.md` with a detailed explanation of the architecture.
    -   Created this `CHANGELOG.md`.
