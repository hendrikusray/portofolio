# Hendrikus Adi Purnama — Portfolio

A responsive English-language portfolio based on the supplied CV. Built with HTML, CSS, and JavaScript, with no build step or runtime dependencies.

## Run locally

```sh
npm run dev
```

Open http://localhost:3000. Requires Python 3. Alternatively, open `index.html` directly; copying the email address requires a secure context and browser clipboard permission.

## Features

- Six projects with category filters and detail dialogs that support Escape.
- Live project search combined with category filters, an empty-state reset, and previous/next case study navigation.
- Clickable architecture layers and a replayable, illustrative request walkthrough from interface to data.
- Scroll progress, section reveals, and pointer highlights that respect reduced-motion preferences.
- Experience accordions, active-section navigation, CV download, email, and LinkedIn.
- Responsive layout, keyboard navigation, reduced motion, and accessible status messages.

Project content lives in `app.js`, profile content in `index.html`, and styles in `styles.css`. Project visuals are conceptual illustrations. Google Fonts are optional, with a sans-serif fallback. The downloadable CV contains contact information from the original document; review it before publishing.

## Validation

`npm run check` checks JavaScript syntax. For static deployment, upload `index.html`, `styles.css`, `app.js`, and the `assets` directory.
