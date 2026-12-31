# Nathan Nguyen — Portfolio

Personal portfolio of **Nathan Nguyen**, Senior Full-Stack Engineer & Technical Product Manager.

Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS**, exported as a fully static site and deployed to GitHub Pages with GitHub Actions.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

All text lives in [`src/data/profile.ts`](src/data/profile.ts) — projects, experience, skills and links. The avatar and CV are in `public/`.

## Deploy

`npm run build` writes the static site to `out/`. Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds and publishes to GitHub Pages.
