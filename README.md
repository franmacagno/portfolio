# Francisco Macagno — personal site (static export)

This folder is a plain, self-contained static site: HTML, CSS and vanilla JS,
no build step, no framework, no backend. It's a manual port of the pages from
the "UXI" Claude canvas artifact, rebuilt so it can be hosted anywhere with
a working contact form and image lightboxes.

## What's included

- `index.html` — Home (hero, "three ways to work," 3 case previews, contact form)
- `experience.html` — My Work (3 case previews + "selected additional work" gallery)
- `case-naranjax.html`, `case-heytutor.html`, `case-foxbox.html` — the 3 case studies
- `404.html` — fallback page for any URL that doesn't match a real page
- `css/style.css` — one shared stylesheet for the whole site
- `js/lightbox.js` — shared image-lightbox behavior (used on the case studies and My Work)
- `js/contact-form.js` — the Home page's contact form (validation, spam protection, and the real submit to Web3Forms)
- `assets/img/` — all images used across the site
- `CNAME` — tells GitHub Pages which custom domain to serve the site on (franciscomacagno.com)
- `robots.txt` / `sitemap.xml` — basic SEO plumbing

**Not included yet:** the AI & Innovation page. It's marked "In development" in
the original design, so its nav link currently points to a page that doesn't
exist yet (`ai.html`). Just say the word when you want it built and wired in.

## Hosting: GitHub Pages

This site is hosted on **GitHub Pages**, directly from this repo's `main`
branch — no separate hosting account, no build step.

- Every push to `main` is picked up by GitHub Pages automatically and goes
  live within a minute or two (GitHub's CDN caches pages for up to 10 minutes,
  so a hard refresh may be needed to see a change immediately after a push).
- The custom domain (`franciscomacagno.com`) is wired up via the `CNAME` file
  in this repo plus DNS records pointed at GitHub Pages' IPs — that's already
  configured, so you don't need to touch it unless the domain itself changes.
- HTTPS is automatic and free, issued by GitHub once the domain is verified.

### Keeping the canvas and the live site in sync

Worth deciding up front: going forward, do you want to keep editing the
design in the Claude canvas and periodically ask me to re-port changes into
this folder, or treat this code as the single source of truth and make
changes here directly (with my help) from now on? Either works — the canvas
is better for fast visual exploration, the code is what's actually live. Just
let me know which you'd rather default to, and I'll follow that process for
future changes.

## Security notes

- The site is fully static — no backend, no database, no login, no cookies — so the attack surface is minimal.
- The contact form has client-side validation, a silent honeypot field, and a small math captcha to cut down on spam/bot submissions before they ever reach Web3Forms.
- HTTPS is automatic and free via GitHub Pages once the domain is connected.
- **One thing worth doing:** log into your Web3Forms dashboard and restrict the access key to franciscomacagno.com. Right now the key will accept submissions from anywhere it's used, which is normal for Web3Forms but worth locking down.
- The Web3Forms access key in `js/contact-form.js` is meant to be public (that's how Web3Forms is designed to work — it's a routing key, not a secret like a password), but if you ever want to rotate it, it's the one line marked at the top of that file.

## Updating content later

- Text/copy changes: edit the relevant `.html` file directly — all content is plain, readable HTML.
- Images: drop a new file into `assets/img/` and update the matching `src`/`data-full` path.
- Site-wide styling: everything lives in the single `css/style.css` file.
- Adding the Consulting / AI & Innovation pages later: just ask, and I'll port them the same way these pages were built, then update the nav links across the site to point to them.
