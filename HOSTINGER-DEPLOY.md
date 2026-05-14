Upload instructions for Hostinger

1. Log in to Hostinger and open the hosting plan connected to `themanojkumar.in`.
2. Open `File Manager`.
3. Go to the `public_html` directory for the domain.
4. Delete the default Hostinger placeholder files if they exist.
5. Upload the contents of the packaged site, or upload the zip and extract it directly inside `public_html`.
6. Make sure `index.html` sits directly inside `public_html`, not inside a nested folder.

Files needed in production

- `index.html`
- `styles.css`
- `script.js`
- `assets/resume_manoj.pdf`

Notes

- The current website is a static site, so it does not need Node, a database, or a build step.
- `server.js` and `start-local.ps1` are only for local preview and should not be uploaded.
