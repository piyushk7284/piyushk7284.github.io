# Piyush Kumar — personal website

A small, static personal website about curiosity, first-principles thinking, mathematics, and building AI systems. Designed for **https://piyushk7284.github.io/**.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. No install or build step is required.

## Publish to GitHub Pages

The repository must be named `piyushk7284.github.io` under the `piyushk7284` account.

```sh
gh auth login --hostname github.com --web --git-protocol https
gh auth switch --hostname github.com --user piyushk7284
git push origin main
```

The website uses GitHub Pages' built-in branch publishing. In the repository's **Settings → Pages**, the source is **Deploy from a branch**, using **main** and **/ (root)**. Every push to `main` updates the site; `.nojekyll` keeps it as a plain static website.

An optional Actions workflow is saved at `.github/pages-workflow.example.yml`. It is inactive and unnecessary for branch publishing.

## Edit

- `index.html`: short personal introduction, four selected-work cards, side projects, education/experience sidebar, and contact links.
- `work/*/index.html`: dedicated technical pages for medical AI, synthetic data, optimal transport and Wasserstein distances, and neural-network foundations. The thesis page presents its motivation and selected results; the other project pages cover the question, approach, evidence, and limitations.
- `sitemap.xml`: the homepage and all four technical pages.
- `styles.css`: responsive layout, colors, typography, print styles, and reduced-motion support.
- `script.js`: the optional, keyboard-accessible Observe / Understand / Build robotic-arm illustration.
- `assets/`: favicon and social-sharing image.

### Edit the mathematical formulas

The Wasserstein integral, neural tangent kernel definition, and Lipschitz bound are pre-rendered from `math/wasserstein.tex`, `math/ntk.tex`, and `math/lipschitz.tex` with KaTeX. After editing the LaTeX sources, run:

```sh
npm ci --ignore-scripts
npm run render:math
```

Commit the generated HTML and `assets/vendor/katex/` together. The script copies the matching CSS, fonts, and license; visitors do not download a math JavaScript renderer. The normal preview and GitHub Pages deployment require no build step.

All content and navigation remain usable without JavaScript. No analytics, trackers, third-party JavaScript, external fonts, or contact-form backend.

The narrative is based on Piyush's supplied resume, LinkedIn profile, and stated motivation. Local-first video intelligence is presented as a personal side project. The site deliberately omits date of birth, phone number, unpublished submission identifiers, and the original source documents.
