# Sam Leung — Portfolio

A static personal portfolio page for **Sam Leung**, built with plain HTML and [Tailwind CSS via CDN](https://tailwindcss.com/docs/installation/play-cdn). No build step — drop it on [GitHub Pages](https://pages.github.com/) and it just works.

## What’s included

- Sticky navigation (desktop + mobile menu)
- Full-bleed hero with Unsplash imagery
- About me, hobbies, skills & languages (with proficiency bars)
- Work experience timeline (VHSoft, FlexSystem) and education
- Project grid with interactive **tech-stack filter**
- Contact section and clean footer

## File layout

```text
index.html              page structure and resume content
css/site.css            custom styles
js/tailwind-config.js   Tailwind theme
js/nav.js               sticky nav and mobile menu
js/projects.js          project filter
js/motion.js            scroll reveal, skill bars, footer year
images/                 portrait and other photos
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8765`.

## Deploy to GitHub Pages

1. Push this repo to GitHub (`https://github.com/luffywz95/my-resume`).
2. In the repo settings, enable **Pages** and set the source to `main` from `/` (root).
3. After a minute or two, the site is live at `https://luffywz95.github.io/my-resume/`.

Because Tailwind loads from the CDN and the site uses plain HTML, CSS, and JS files, you do not need Actions, npm, or a compile step.

## Customize

- Contact email: `sam.leungwz@gmail.com`
- LinkedIn: [waichi-leung-68b8ab276](https://www.linkedin.com/in/waichi-leung-68b8ab276)
- Phone number is intentionally omitted.
- Portrait: `images/sam-leung.jpg`
- Swap remaining Unsplash URLs for your own project photos.
- Adjust project cards and `data-tech` filter tags as needed.
