# AlignCore Solutions Website

Source code for [aligncoresolutions.com](https://aligncoresolutions.com).

It's a plain static site (HTML, CSS and a bit of JavaScript), so there's no build step and nothing to install. The code lives here on GitHub and the site is deployed on Vercel, so anything pushed to `main` goes live automatically.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Structure

```
index.html              Home page
blog/                   Blog page and articles
privacy-policy/         Privacy policy
404.html                Page not found
assets/css/             Styles
assets/js/              Scripts, blog post list, testimonials
assets/img/             Logo, photos, icons
vercel.json             Vercel settings
```

## Updating content

- **New blog post:** copy `blog/_post-template.html`, write the post, then add it to the top of `assets/js/posts.js`.
- **Testimonials:** edit `assets/js/testimonials.js`.
- **Text and sections:** edit `index.html`.
- **Colors:** change the variables at the top of `assets/css/styles.css`.

## Deployment

The site is hosted on Vercel, linked to this repo (Framework Preset: Other, no build command). Pushes to `main` deploy to production, and other branches get a preview link.
