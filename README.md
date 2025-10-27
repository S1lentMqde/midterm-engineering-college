# Engineering College — Static Brochure Website

This repository contains a static, responsive brochure-style website for Engineering College. It is built with HTML5, CSS3, Bootstrap 5 and vanilla JavaScript (ES6+). The site is intended for deployment on GitHub Pages.

Contents
- `index.html` — Home (hero, featured programs, highlights)
- `about.html` — About and Programs
- `admissions.html` — Admissions overview and fees
- `student-life.html` — Clubs and campus news (accordion)
- `contact.html` — Contact page with basic contact form and anti-spam honeypot
- `registration.html` — Advanced registration form with client-side validation
- `css/style.css` — Project styles
- `js/main.js` — Client-side behaviors (validation, filters, accessible success messages)
- `assets/` — Simple SVG illustrations and logo (original, lightweight)

Accessibility & UX
- Mobile-first, responsive layout using Bootstrap 5.
- Fixed top navigation with collapsible menu on small screens.
- Accessible form labeling, inline validation messages, and visible focus outlines.
- Sufficient color contrast and keyboard operability supported.

Interactive behaviors (progressive enhancement friendly)
- Program filter on the home page (JS-driven, degrades to show all when JS off).
- Accordion for announcements using Bootstrap's accessible accordion.
- Contact form: honeypot anti-spam, client-side validation and accessible status message.
- Registration form: client-side validation, password match check, submit gating until terms accepted, accessible success state.

Credits
- All illustrations and the logo are original, simple SVGs included in `assets/`.

Deploy to GitHub Pages
1. Create a new public repository on GitHub and push the contents of this folder to the repository root (or `gh-pages` branch). Example:

```powershell
git init
git add .
git commit -m "Initial site"
git remote add origin https://github.com/<your-username>/<repo>.git
git branch -M main
git push -u origin main
```

2. Enable GitHub Pages in the repository settings and point it to the `main` branch (or `gh-pages` branch) and the root folder. GitHub will publish the site at `https://<your-username>.github.io/<repo>/`.

Notes
- The forms are client-side only (no server). Submitted data are not sent to a backend; instead user-visible confirmations are shown.
- Keep images and assets small to preserve page weight. Replace SVG placeholders with optimized production artwork where desired.
