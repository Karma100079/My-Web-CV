# Karma Yeshey — Portfolio Studio

A complete, original portfolio for Karma Yeshey. Dark charcoal, mint accents,
editorial typography, a real portrait, and blockchain-inspired geometry.

## Run locally

This is a buildless website. No package installation or API keys are required.
From this folder run:

    python3 -m http.server 8000 --directory dist

Then open http://localhost:8000 in a browser.

## Project files

- dist/index.html: accessible page structure and all primary portfolio content.
- dist/styles.css: responsive design, content animation, and reduced-motion rules.
- dist/app.js: project details, scroll effects, menu, motion control, and email copying.
- dist/assets: portrait, downloadable CV, original SVG illustrations, favicon, and social image.
- .openai/hosting.json: deployment identity and the static output directory.

## Motion and interaction

The page uses native CSS animations, IntersectionObserver, requestAnimationFrame,
and a small Web Animations enhancement. It does not depend on a remote animation
library or CDN. The actual headings, paragraphs, portrait, project content,
skill groups, and timeline take part in the animation.

The header motion control respects the operating-system preference on first
visit and remembers the visitor's explicit choice. Reduced mode removes
continuous loops, parallax, reveal translations, and sticky project stacking.
Off-screen decorations and hidden-tab animations are paused.

Project detail dialogs support Escape, backdrop dismissal, and focus restoration.
Skill groups are native expandable details elements. Navigation remains native
anchor navigation. Email opens an email application; the copy action reports
success only when copying succeeds. There is no simulated contact form.

## Update content

Edit primary copy in dist/index.html and project detail content in the projects
object near the top of dist/app.js. Replace assets using the existing filenames,
or update their matching references. The source CV is downloadable as supplied.

No GitHub, LinkedIn, repository, or live-demo links have been invented. Add
verified links when they are provided. No external analytics or tracking is used.

## Asset provenance and content notes

- The portrait was extracted unchanged from the CV supplied by Karma Yeshey.
- The downloadable PDF is the supplied CV, unchanged.
- The three project visuals, favicon, and social-card SVG are original artwork
  created for this portfolio. Project visuals are labelled concept illustrations.
- System fonts are used; there are no external font or stock-image dependencies.
- Degree completion is presented as expected June 2027.
- Yesheey Tourism is dated Founded July 2025; the ambiguous future end date is omitted.
- Games coordination is presented as campus leadership, without claiming a
  completed certificate.
- AWS learning is described as an online certificate, not a named professional
  certification.

## Deployment

The site is portable static HTML, CSS, JavaScript, and assets. Deploy the contents
of dist to any static website host. The Sites-specific manifest is only used by
the managed publishing workflow.
