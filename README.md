# Yusuf Aldimassi — personal website

This portable static website is exported from the tested Site revision 1dda317. It needs no npm, framework, server, or ChatGPT subscription. The code here is independent of the privately hosted ChatGPT copy.

## Publish on GitHub Pages

1. Extract this archive. The files inside the yusuf-portfolio-github-ready folder are the website.
2. Clone your existing yusufa-08.github.io GitHub repository, or create it first if it does not exist.
3. Copy the contents of the extracted folder directly into the repository root. Do not nest the folder inside the repo. Keep the .git folder intact.
4. In VS Code, open the repository folder and preview it with:
   python3 -m http.server 8000
   Then open http://localhost:8000.
5. Review changed files with git status and git diff. If ready, stage the website files, commit and push:
   git add index.html styles.css script.js resume.html favicon.svg berkeley-illustration.webp .nojekyll README.md
   git commit -m "Update personal portfolio"
   git push
6. In GitHub Settings > Pages, choose Deploy from a branch, select the correct branch (commonly main) and /(root), then Save. GitHub will show deployment progress and its public URL.

## Maintain the website

- index.html: homepage, project summaries, experience, education, contact, and asset references.
- script.js: projectData contains the longer descriptions shown in project-detail dialogs. Also handles filtering, theme switching, copy email, and the mobile menu.
- resume.html: web resume, with public-safe contact information and print styling.
- styles.css: global and responsive styling. A final section of the stylesheet declares the low-glare dark and light theme variables.
- favicon.svg: browser tab icon.
- berkeley-illustration.webp: hero campus illustration.
- .nojekyll: tells GitHub Pages to serve the static files directly.

To add a photo, create an images folder in the repository root, put a photo you have permission to use there, and reference the relative path in an image tag in index.html. For example: <img src="images/eagle-project.jpg" alt="Volunteers working on the Eagle Scout storage facility">. Include the actual images folder when committing. Do not publish private client information, private personal data, or solutions to restricted coursework. Keep filenames lowercase, use hyphens rather than spaces, and add descriptive alt text.

Every time you edit, preview locally, run git status, stage the specific changed files, commit, and push. GitHub Pages redeploys from the selected branch. Keep working in the repository, rather than editing downloaded copies. The code is portable and does not depend on ChatGPT.
