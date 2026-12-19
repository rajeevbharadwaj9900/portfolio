# Rajeev Bharadwaj — Portfolio

Personal portfolio site for Theganahally Rajeev Bharadwaj: data engineering at Accenture,
Android apps in Kotlin, and machine-learning projects.

Built with React 19, TypeScript and Vite. No UI framework — the styles live in
`src/styles/portfolio.css`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview
```

## Where the content lives

All résumé content — experience, projects, skills, certifications — is in
`src/data/resumeData.ts`. Editing that file updates the site.

`public/Rajeev-Bharadwaj-Resume.pdf` is the downloadable résumé linked from the nav, hero
and contact sections. Replace the file (keeping the name) to publish an updated version.

## Structure

```
src/App.tsx                    page composition
src/components/Site/           nav, hero, sections, background effects
src/components/Site/Sections.tsx  about, projects, experience, skills, contact, footer
src/data/resumeData.ts         all content
src/styles/portfolio.css       design system and layout
```

Deployed on Netlify (`netlify.toml` rewrites everything to `index.html`).
