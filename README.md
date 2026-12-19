# Girish Mahajan — Interview Portfolio


[![Deploy portfolio to GitHub Pages](https://github.com/sitarucorp/gsmahajan-personal-portfolio/actions/workflows/pages.yml/badge.svg)](https://github.com/sitarucorp/gsmahajan-personal-portfolio/actions/workflows/pages.yml)

[![pages-build-deployment](https://github.com/sitarucorp/gsmahajan-personal-portfolio/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/sitarucorp/gsmahajan-personal-portfolio/actions/workflows/pages/pages-build-deployment)


This repository contains a concise, public portfolio created to support interview conversations. It gives recruiters, hiring teams, and technical interviewers a clear view of Girish's 14+ years in software engineering, his hands-on technical leadership, and selected examples of delivery across Java, cloud platforms, and observability.

The portfolio is designed to make it easy to assess both engineering depth and customer value: how complex requirements became dependable systems, what Girish personally delivered, and how the work supported broader product goals. It also shows his current direction toward AI engineering and agentic systems without presenting that learning focus as a long production-AI track record.

The target repository is [`sitarucorp/gsmahajan-personal-portfolio`](https://github.com/sitarucorp/gsmahajan-personal-portfolio). The site is static and read-only for visitors. Update its source files and publish a commit to evolve the portfolio; no CMS, database, or build step is required.

## Portfolio contents

- `/` and `/index.html` are Girish’s portfolio cover. Sharvary’s main profile is at `/sharvary/`; `/sharvary.html` redirects there. Girish’s cover is also available at `/girish.html`.
- `experience.html` contains the employment chronology, education, awards, certifications, and peer perspective.
- `/sharvary/` is Sharvary’s profile. Her print-ready résumé is at `sharvary/resume.html`, with a downloadable PDF at `sharvary/sharvary-resume.pdf`.
- `projects.html` presents project synopses, flagship repository, and GitHub profile links.
- `case-studies/apm-load-generator.html` describes the APM workload-generation contribution and its scope.
- `case-studies/cloudseer.html` covers CloudSeer security intelligence, data architecture, and operational automation.
- `case-studies/telecom-product-engineering.html` covers SIM Toolkit PhoneBackup, Opera Mini LearnEnglish, and telecom messaging and telephony explorations.
- `case-studies/reelset-rnd-concept.html` presents ReelSet as an upcoming Gen Alpha care-focused hardware R&D concept, with its current status and proposed validation path.
- `case-studies/systems-rd-notes.html` collects early AgenticOS, TakeoutTidy, and intermittent-relay ideas, separating original problem framing from AI-assisted architectural elaboration.
- `styles.css` controls the visual design and responsive layouts.
- `analytics.js` contains the optional GA4 integration and visitor consent controls.
- `favicon.ico` provides the GM computer-style site icon and is included in the Pages build.
- The GitHub Pages build appends its IST build timestamp to every deployed HTML page title.
- `assets/Girish-Mahajan-Resume-2025.pdf` is downloadable from the cover introduction.
- `assets/profile.jpg` is the cover portrait. Replace it with an updated image using the same filename.

## Editing

Edit the visible copy directly in the relevant HTML file. Update layout and colors in `styles.css`. Preview `index.html` locally, then commit and push your changes. Relative links allow the pages to work from a repository subpath or a custom domain.

## Visitor analytics

The site includes optional Google Analytics 4 support. The GitHub Actions workflow reads the Measurement ID (`G-...`) from the `ANALYTICS_MEASUREMENT_ID` secret in the `github-pages` environment and inserts it into the published site. In GitHub, open **Settings → Environments → github-pages → Add environment secret** to configure it. The source repository contains only a placeholder. The ID must be present for the workflow to publish successfully.

The published tag does not load until a visitor accepts analytics; visitors can reject or reopen **Tracking preferences** at any time. GA4 can report daily visits, pages, referral sources, devices, and approximate geography such as country, region, or city. Location estimates may be imprecise and do not identify visitors by name. The Measurement ID will be visible in the public browser code because GA4 requires it there; the GitHub secret keeps it out of committed source files.

## Publishing with GitHub Pages

1. Push this folder to the `sitarucorp/gsmahajan-personal-portfolio` repository.
2. In GitHub, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
3. Add the GA4 ID as the `ANALYTICS_MEASUREMENT_ID` environment secret under the `github-pages` environment.
4. Push to `main` or run **Deploy portfolio to GitHub Pages** from the Actions tab. The workflow publishes the site at the repository's Pages URL.

## Content notes

Employment details, education, awards, and credentials reflect the supplied resume and profile information. The AI direction describes current learning and target work. APM cost figures and some CloudSeer details are based on the project context supplied for this portfolio. The projects page links several public GitHub profiles, making those profiles discoverable together from this site.

