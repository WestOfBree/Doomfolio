# Paul Doom portfolio

A Next.js portfolio for tattoo artist and body piercer Paul Doom. The initial portfolio images and booking form are adapted from the Witching Hour project.

## Getting started

Install dependencies with `npm install`, then run `npm run dev` and open http://localhost:3000.

Run `npm run lint` and `npm run build` to validate changes.

## Content and booking

Artist details, the selected portfolio images, theme classes, and the Formspree endpoint live in `app/lib.tsx`. Images are stored under `public/artists/paul-doom`. Both tattoo and piercing forms send requests to Paul's existing Witching Hour Formspree endpoint; they do not create confirmed appointments. The endpoint must be configured to accept submissions from the deployed site, and Formspree's attachment limits and plan requirements apply.

On an initial page load, the logo entrance traces the original artwork along three SVG paths for at least five seconds and waits for the browser's load event. It does not repeat during navigation within the site. With reduced motion enabled, the logo remains still; without JavaScript, the entrance is skipped.

This is an initial scaffold: additional artwork, projects for sale, and shop functionality can be added as content and requirements become available.
