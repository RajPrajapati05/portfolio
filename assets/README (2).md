# Raj Prajapati — Portfolio Website

A premium, fully responsive portfolio site built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build tools, no backend.

## File structure

```
/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── resume.pdf
│   ├── profile-photo.jpg
│   └── project-images/
└── README.md
```

## Running locally

No build step is required. Either:

- Open `index.html` directly in a browser, or
- Serve it with any static server, e.g. `npx serve .` or `python3 -m http.server`

## Customizing

- **Colors / theme**: edit the CSS variables at the top of `css/style.css` (`--violet`, `--green`, etc).
- **Profile photo**: replace `assets/profile-photo.jpg`.
- **Resume**: replace `assets/resume.pdf` (used by both the "View Resume" modal and "Download Resume" button).
- **Projects / Skills / Experience / Achievements**: all content lives in JS data arrays near the top of `js/script.js` — edit the objects there, no HTML editing needed.
- **Contact form**: currently falls back to a `mailto:` link since there's no backend. To use a real form service, swap the submit handler in `script.js` for a [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com) call.

## Deployment (free static hosting)

**GitHub Pages**
1. Push this folder to a GitHub repository.
2. Go to Settings → Pages → set source to the `main` branch, root folder.
3. Your site will be live at `https://<username>.github.io/<repo>/`.

**Netlify**
1. Drag and drop this folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect your GitHub repo.
2. Netlify auto-deploys on every push — no build command needed.

**Vercel**
1. Import the repo at [vercel.com/new](https://vercel.com/new).
2. Framework preset: "Other" (static site) — no build command needed.

## Tech notes

- Dark/light theme persisted via `localStorage`.
- Scroll-reveal animations powered by `IntersectionObserver`.
- Hero particle background drawn with the Canvas API.
- Icons via Font Awesome (CDN), fonts via Google Fonts (Space Grotesk + Inter).
