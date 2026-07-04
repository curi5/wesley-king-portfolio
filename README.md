# Personal Portfolio Website

A dark-themed personal portfolio built with [Astro](https://astro.build), deployed to **GitHub Pages** via GitHub Actions.

## Features

- **Home page** — Power Platform, Azure, and AI focus with contact details, social links, and CV download
- **Success Stories** — Markdown-driven project case studies
- **Projects** — Markdown-driven project posts
- **No-code content** — Add `.md` files to `content/` and push to deploy

## Local Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # preview production build
```

## Adding Content

### Project post

1. Create a file in `content/projects/my-project.md`
2. Add frontmatter and markdown body
3. Commit and push to `main` — GitHub Actions deploys automatically

### Success story

Add markdown files to `content/success-stories/` with frontmatter. See existing examples in that folder.

### Site details (name, contact, social)

Edit [`src/config/site.ts`](src/config/site.ts).

### CV

Replace [`public/cv.pdf`](public/cv.pdf) with your actual CV file.

## GitHub Pages Setup (One-Time)

### 1. Create a GitHub repository

Create a repo on GitHub (e.g. `portfolio-website` or `curi5.github.io` for a user site).

### 2. Enable GitHub Pages

In your repo → **Settings → Pages**:

- **Source:** GitHub Actions

### 3. Push your code

```bash
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 4. Your live URL

| Repo type | Example repo | Live URL |
|-----------|--------------|----------|
| **User site** | `curi5.github.io` | `https://curi5.github.io` |
| **Project site** | `portfolio-website` | `https://curi5.github.io/portfolio-website/` |

The workflow sets `site` and `base` automatically based on your repo name.

After the first successful deploy, update `url` in [`src/config/site.ts`](src/config/site.ts) and commit if needed.

### 5. Custom domain (optional)

1. Add a `CNAME` file to `public/` with your domain (e.g. `www.yourdomain.com`)
2. Configure DNS with your domain provider
3. Enable the custom domain in **Settings → Pages**

## How deployment works

On every push to `main`, [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Sets the correct Astro `site` and `base` path for your repo
2. Runs `npm ci` and `npm run build`
3. Uploads `dist/` to GitHub Pages

No Azure secrets or storage accounts required.

## Project Structure

```
content/
  projects/             # Project markdown files
  success-stories/      # Case study markdown files
public/
  cv.pdf                # Your CV
  images/               # Static images
src/
  config/site.ts        # Name, contact, social links
  components/           # Reusable UI components
  layouts/              # Page layouts
  pages/                # Routes (home, projects, success stories)
.github/workflows/      # CI/CD pipeline
```
