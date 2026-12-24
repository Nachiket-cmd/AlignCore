# AlignCore Solutions — website

The website for [aligncoresolutions.com](https://aligncoresolutions.com): a fast, static site
(HTML, CSS and a little JavaScript) with no build step and no dependencies.
The code lives on **GitHub** and the site is hosted on **Vercel**.

---

## How it's set up

- **GitHub** stores the code. Edit it there (or on your computer) and keep a full history of every change.
- **Vercel** hosts the live site. It is connected to the GitHub repository and publishes
  every change to the `main` branch automatically.

There is no build step: Vercel serves the files exactly as they are in this repository.

---

## 1. Put the code on GitHub

1. Sign in to GitHub and click **New repository**.
2. Name it, for example `aligncore-website`. Private is fine — Vercel can deploy private repositories.
3. Do **not** add a README, .gitignore or license — this folder already has them.
4. Click **Create repository**, then add the code in one of two ways:

**Option A — in the browser**

On the new repository's page, click **uploading an existing file**, drag in *everything inside*
this folder (not the folder itself, and include the hidden `.gitignore`), then click **Commit changes**.
On a Mac, press `Cmd + Shift + .` in Finder to show hidden files.

**Option B — with Git** (this folder is already a Git repository with its history)

```bash
cd aligncore-website
git remote add origin https://github.com/YOUR-ACCOUNT/aligncore-website.git
git push -u origin main
```

## 2. Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) (signing in with your GitHub account is easiest).
2. Click **Add New… → Project**, and **Import** the `aligncore-website` repository.
   If it isn't listed, use **Adjust GitHub App Permissions** to give Vercel access to it.
3. On the configuration screen:
   - **Framework Preset:** `Other`
   - **Root Directory:** leave as `./`
   - **Build Command:** leave empty (override it to empty if Vercel fills one in)
   - **Output Directory:** leave as default
   - **Install Command:** leave empty
4. Click **Deploy**. In under a minute the site is live at a `*.vercel.app` address.

## 3. Connect aligncoresolutions.com

1. In the Vercel project, go to **Settings → Domains**.
2. Add `aligncoresolutions.com` and `www.aligncoresolutions.com`
   (Vercel will offer to redirect one to the other — choose the one you prefer as the main address).
3. Vercel then shows the exact DNS records to create. Add them at the company where the domain
   is registered, and remove the old records that point to the WordPress host.
4. Vercel issues the HTTPS certificate automatically once DNS has updated (usually minutes,
   occasionally up to 24–48 hours).

Only switch the DNS once you're happy with the site on its `vercel.app` address.
Guide: https://vercel.com/docs/domains

## Making changes

- Commit to the **`main`** branch → Vercel updates the live site automatically.
- Commit to any **other branch** or open a **pull request** → Vercel builds a private
  *preview* link so you can check the change before it goes live.
- To undo a bad change, open **Deployments** in Vercel and **Promote** an earlier one,
  or revert the commit in GitHub.

## `vercel.json`

Small settings file for Vercel. It caches images, styles and scripts for a week for faster
repeat visits, and adds standard security headers. `404.html` is picked up automatically as
the "page not found" page.

If you replace an image or stylesheet and a visitor still sees the old one, it's the one-week
cache: rename the file (for example `styles.v2.css`) and update the link, or lower `max-age`.

---

## What's inside

```
index.html                 Home page
blog/index.html            Blog page (lists every post)
blog/*.html                One file per article
blog/_post-template.html   Copy this to start a new article (hidden from search engines)
privacy-policy/index.html  Privacy policy
404.html                   "Page not found" page
assets/css/styles.css      All styling (colors are variables at the top)
assets/js/posts.js         List of blog posts
assets/js/testimonials.js  Client testimonials for the carousel
assets/js/main.js          Menu, carousel, blog cards, scroll effects
assets/img/                Logo, icons, photo, social share image
vercel.json                Vercel settings (caching and security headers)
robots.txt, sitemap.xml    For search engines
```

## Preview on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Common edits

**Write a blog post**

1. Copy `blog/_post-template.html` to `blog/my-new-post.html` (lowercase, hyphens).
2. Write the article in that file: title, summary, category, reading time and text.
3. Add an entry for it at the top of `assets/js/posts.js`.
   The home page shows the newest three; the blog page shows them all.
4. Add the new page's address to `sitemap.xml`.

The three starter articles are drafts based on our company profile. Review them before going live.

**Add testimonials** — open `assets/js/testimonials.js` and replace each placeholder with the
client's quote, name, job title and company. Add or remove entries freely; the carousel adjusts.
Get each client's permission before publishing their name or company.

**Change text** — edit `index.html`; each section is labelled with a comment.

**Change colors** — edit the variables in `:root` at the top of `assets/css/styles.css`.

**Replace the photo** — overwrite `assets/img/devendra-singh.jpg` and `.webp`, keeping the names.

**Privacy policy** — `privacy-policy/index.html` describes how this static site handles data.
Have it reviewed before launch, and update it if you add forms, analytics or cookies.

## Contact form

The contact buttons open the visitor's email app. A static site can't process forms by itself;
to add an on-page form later, use a form service such as Formspree or Basin.
