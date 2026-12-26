# Yusuf Aldimassi | Portfolio

Personal portfolio of Yusuf Aldimassi, a Data Science student at UC Berkeley and software developer at erate.fyi. The site showcases selected work in software engineering, data science, applied AI, and community leadership.

**[Visit the live portfolio](https://yusufa-08.github.io/)** · [View résumé](https://yusufa-08.github.io/resume.html) · [LinkedIn](https://www.linkedin.com/in/yusuf-aldimassi/)

## Selected work

- **erate.fyi** — Full-stack deadline management, calendar subscription APIs, and search and filtering improvements for an E-Rate funding platform.
- **Applied AI and data science** — Current AI product development, [WVMA Community Chatbot](https://github.com/yusufa-08/wvma-chatbot) (an independent RAG project with 176 passing automated tests), and a customer churn prediction project.
- **Animator** — A UC Berkeley CS 61A project exploring interpreters and functional programming in Gleam.
- **Community leadership** — Eagle Scout service project, including construction photos and project outcomes.

## Technical overview

The portfolio is a static website built with HTML, CSS, and vanilla JavaScript and hosted on GitHub Pages. It requires no build step.

- Responsive layouts with persistent dark and light mode preferences.
- Project filtering and same-page project details and photo viewers.
- Actual WVMA chatbot screenshots with a same-page photo viewer, an embedded project demonstration video, and a print-friendly résumé.

## Repository structure

| File | Purpose |
| --- | --- |
| `index.html` | Portfolio, selected projects, experience, and contact information |
| `resume.html` | Public, print-friendly résumé |
| `styles.css` | Responsive layout, typography, and theme styling |
| `script.js` | Theme switching, project filters, dialogs, and other interactions |
| Media assets | Project photos, demonstration video, and site artwork |

## Run locally

```bash
git clone https://github.com/yusufa-08/yusufa-08.github.io.git
cd yusufa-08.github.io
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser.

The live site is deployed from the `main` branch using GitHub Pages.
