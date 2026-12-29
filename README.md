# Sai Kumar Reddy Kasarla

Personal portfolio at [saikumar1767.github.io](https://saikumar1767.github.io/). React and Vite render the site to static HTML and add interactivity in the browser.

## Development

Use a current Node.js LTS release.

```sh
npm ci
npm run dev
```

- Edit career history, education, project links and contact details in `src/data/portfolioData.js`.
- The project demos use local sample data. The SentinelOps walkthrough follows the public database timeout example. The sentiment demo uses one synthetic headline and adjustable simulated momentum.
- The form loads EmailJS only on submission. Direct email and LinkedIn links remain available without JavaScript.

## Test and preview

```sh
npm test
npm run build
npx playwright install chromium
npm run test:browser
npm run preview
```

Browser tests read the built files from `dist`, mock EmailJS and block external traffic. Set `CHROMIUM_PATH` to use an existing Chromium executable. Tests cover navigation, form retries, project demos, the static fallback and axe accessibility scans.

## Publishing

Source lives on `main`. GitHub Pages serves the root of `gh-pages`. Run `npm run deploy` from a tested checkout with GitHub write access. It builds the site before publishing. Confirm the live links after the Pages deployment finishes.

## Optional analytics

Analytics is off by default. Without a measurement ID the site skips the analytics prompt, storage and tag loading. A configured production build asks before loading GA4, respects browser privacy signals and lets visitors change their choice in the footer.

For a future opt-in deployment, set only the public `VITE_GA4_MEASUREMENT_ID` in an ignored `.env.local` file. Disable automatic enhanced measurement in the GA4 web stream before activation. The source and action allowlists are in `src/analytics.mjs`. Keep reporting credentials, email destinations and private automation outside this repository.
