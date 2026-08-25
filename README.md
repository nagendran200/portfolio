# Nagendra Babu — Portfolio

## Run locally
```
npm install
npm run dev
```
Open http://localhost:5173

## Build
```
npm run build
```
Outputs static files to `dist/` — deploy that folder to Vercel, Netlify, or GitHub Pages.

## Edit content
Everything text-based lives in `src/data/content.js` — profile info, about
copy, stats, skills, experience, and projects. Change it there; every
component reads from this file.

## Structure
```
src/
  data/content.js       all resume content
  hooks/useReveal.js     scroll-reveal + reduced-motion hook
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Contact.jsx
    Footer.jsx
    Reveal.jsx           shared scroll-reveal wrapper
  App.jsx
  App.css
```
