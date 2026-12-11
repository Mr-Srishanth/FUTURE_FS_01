# Personal Professional Portfolio Website

**Future Interns — Full Stack Web Development Internship, Task 1**
CIN ID: FIT/DEC26/FS22347

A personal portfolio website for **Arrabola Srishanth**, built with plain
HTML, CSS, and JavaScript — no frameworks, no build step.

## Live site

Deployed with GitHub Pages from this repository.

## Features

- Hero section with name, role, and profile links (GitHub, LinkedIn, Email)
- About section with background and current internships
- Skills grouped by category (Languages, Frontend, Backend & Data, Tools)
- Projects showcase — SkillNova AI, ProjectNova, and StorySnap AI,
  each with live links
- Certifications list — click any certification to open a modal with the
  certificate image and a short description
- Contact form that emails submissions via FormSubmit
- SEO-friendly structure: semantic HTML, meta description, Open Graph tags
- Fully responsive layout for mobile and desktop
- Small JavaScript touches: scroll-reveal animations, active nav highlighting,
  automatic footer year

## Tech stack

- **Frontend:** HTML5, CSS3 (custom properties, Grid, Flexbox), vanilla JavaScript
- **Fonts:** Instrument Sans + IBM Plex Mono (Google Fonts)
- **Form handling:** FormSubmit (email notifications)
- **Hosting:** GitHub Pages

## How it works

- `index.html` — page structure and content, organised in numbered sections
- `style.css` — warm paper theme with ink text and a single blue accent;
  layout uses CSS Grid and Flexbox with a mobile breakpoint at 640px
- `script.js` — IntersectionObserver-based scroll reveal and nav highlighting,
  plus the automatic footer year

## Run locally

Open `index.html` in any browser, or serve the folder:

```bash
npx serve .
```
