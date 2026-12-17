# Charles Woehr — ePortfolio

Mobile-friendly static recreation of Charles Woehr's Google Sites ePortfolio
(Chemical Engineering, Penn State University), built for GitHub Pages.
No build step, no dependencies — plain HTML, CSS, and a small navigation script.

## Pages

- `/` and `/home/` — Home
- `/about-me/` — About Me
- `/resume/` — Resume (education, experience, featured projects, coursework, skills, organizations)
- `/sample-work/` — Sample Work index
  - `/sample-work/technical-description/`
  - `/sample-work/instruction-set/`
  - `/sample-work/electrospinning-report/`
  - `/sample-work/methanol-plant-design/`
- `/contact/` — Contact

All internal links and assets are relative, so the site works both at a
GitHub Pages user-site root (`username.github.io`) and under a project path
(`username.github.io/repo-name/`). `.nojekyll` disables Jekyll processing.

## Preview locally

```sh
cd charles-woehr-eportfolio
python3 -m http.server 8000
# open http://localhost:8000/
```

## Publish on GitHub Pages

1. Create a GitHub repository (for a user site, name it `username.github.io`;
   any name works for a project site).
2. Push the contents of this folder to the repository's default branch:

   ```sh
   git init
   git add .
   git commit -m "Add ePortfolio site"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```

3. In the repository, go to **Settings → Pages**, set **Source** to
   "Deploy from a branch", choose `main` and `/ (root)`, and save.
4. The site appears at `https://USERNAME.github.io/REPO/` (or
   `https://USERNAME.github.io/` for a user-site repo) within a minute or two.

## Notes

- Images from the original Google Sites pages are hot-linked from Google's
  image CDN (`sites.google.com/sitesv-images-rt/...`) with lazy loading.
  If those URLs ever stop resolving, download the images into `assets/`
  and update the `src` attributes.
- Resume project visuals are CSS panels (the originals were image carousels
  inside embedded frames).
- Fonts: Montserrat (headings) and Roboto (body) via Google Fonts, with
  system-font fallbacks.
