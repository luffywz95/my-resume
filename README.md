# Maya Chen — Portfolio

A static personal portfolio page built with plain HTML and [Tailwind CSS via CDN](https://tailwindcss.com/docs/installation/play-cdn). No build step — drop it on [GitHub Pages](https://pages.github.com/) and it just works.

## What’s included

- Sticky navigation (desktop + mobile menu)
- Full-bleed hero with Unsplash imagery
- Project grid with interactive **tech-stack filter**
- Experience & education timeline
- About, contact, and a clean footer

All copy and images are placeholders so you can preview the layout immediately.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8765`.

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. In the repo settings, enable **Pages** and set the source to the branch that contains `index.html` (usually `main`), served from `/` (root).
3. After a minute or two, the site is live at `https://<username>.github.io/<repo>/`.

Because Tailwind loads from the CDN and scripts are inline, you do not need Actions, npm, or a compile step.

## Customize

- Replace the name, bio, and project blurbs in `index.html`.
- Swap Unsplash URLs for your own photos.
- Update the filter tags via each project’s `data-tech` attribute (comma-separated) and the filter buttons’ `data-filter` values.
- Point contact and social links to your real profiles.
