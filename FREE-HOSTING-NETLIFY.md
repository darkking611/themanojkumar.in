Free hosting setup for `themanojkumar.in`

Goal

- Host the static site for free on Netlify
- Keep the domain at Hostinger
- Point the domain DNS from Hostinger to Netlify

Use this folder for the upload

- `C:\Users\611ma\OneDrive\Documents\New project 2\hostinger-package`

Steps

1. Create a free Netlify account and open Netlify Drop or the Netlify dashboard.
2. Drag the `hostinger-package` folder into Netlify to create a new static site.
3. Wait until Netlify gives you a default site URL like `something.netlify.app`.
4. In Netlify, open Site configuration -> Domain management.
5. Add your custom domain:
   - `themanojkumar.in`
6. If Netlify asks for a primary domain, prefer:
   - `www.themanojkumar.in`
7. In Hostinger, open:
   - Domains -> Domain portfolio -> Manage -> DNS / Nameservers -> DNS records
8. Add the apex/root domain record:
   - Type: `CNAME` in Hostinger
   - Name: `@`
   - Target: `apex-loadbalancer.netlify.com`
   - Hostinger will show this as an `ALIAS` for the root domain
9. Add the `www` record:
   - Type: `CNAME`
   - Name: `www`
   - Target: your Netlify hostname, for example `something.netlify.app`
10. Save the records and wait for DNS propagation.
11. Return to Netlify and wait for DNS verification and HTTPS provisioning.

Notes

- Upload the folder itself to Netlify, not the local preview files like `server.js` or `start-local.ps1`.
- DNS changes can take a while to propagate.
- If you use `www` as primary, Netlify can redirect `themanojkumar.in` to `www.themanojkumar.in`.
