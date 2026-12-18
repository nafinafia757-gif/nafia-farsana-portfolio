# Nafia Farsana MP – Data Science Portfolio

A responsive portfolio for a data science intern candidate, built with Next.js and Tailwind CSS. It leads with projects (problem, solution, contribution, outcome) and keeps all content in one data file.

Suggested repository name: `nafia-farsana-portfolio`

## Tech stack
- Next.js 14 (App Router), React 18
- Tailwind CSS 3
- Light and dark mode (follows system preference, toggle in header)
- No API keys or environment variables

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000. For a production check, run `npm run build` then `npm start`.

## Customize
- All text, projects, skills, education, certifications and links live in `data/portfolio.js`.
- Add a project by adding an object to the `projects` array. Replace the GitHub link with the specific repository or live demo URL when available.
- Replace `public/Nafia_Farsana_MP_Resume.pdf` to update the resume download (keep the file name or change `resume` in the data file).
- Colors are CSS variables in `app/globals.css`; fonts are in `tailwind.config.js`.

## Structure
```
app/            layout, page, global styles
components/     Header, Hero, Projects, ProjectCard, About, Skills, Education, Contact, Footer, Section, ThemeToggle
data/           portfolio.js (all content)
public/         resume PDF
```

## Deploy
Push to GitHub, import the repository in Vercel, and deploy with the default Next.js settings.
