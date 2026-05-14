GitHub Pages setup for `themanojkumar.in`

What is already prepared locally

- `index.html`
- `styles.css`
- `script.js`
- `assets/resume_manoj.pdf`
- `CNAME` with `themanojkumar.in`
- `.nojekyll`

What you still need on GitHub

1. A GitHub repository containing these files at the repository root
2. GitHub Pages enabled for that repository
3. DNS records at Hostinger pointing the domain to GitHub Pages

Hostinger DNS records for GitHub Pages

- Apex/root domain `@`
  - Type: `A`
  - Values:
    - `185.199.108.153`
    - `185.199.109.153`
    - `185.199.110.153`
    - `185.199.111.153`
- `www`
  - Type: `CNAME`
  - Target: `YOUR_GITHUB_USERNAME.github.io`

Notes

- Replace `YOUR_GITHUB_USERNAME` with your real GitHub username.
- Once GitHub Pages is enabled and the custom domain is set in repository settings, GitHub will issue HTTPS after DNS finishes propagating.
