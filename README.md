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
- `netlify.toml` — Netlify config: security headers + caching rules
- `robots.txt` / `sitemap.xml` — basic SEO plumbing (update the domain in both once you have one — see below)

**Not included in this first deploy:** Consulting and AI & Innovation pages.
Both are marked "In development" in the original design and weren't part of
this round, so their nav links currently point to pages that don't exist yet
(`consulting.html`, `ai.html`). That's expected for now — just say the word
when you want those built and wired in.

## How to deploy on Netlify (no account setup beyond creating one)

**Fastest way — drag and drop:**
1. Go to [app.netlify.com](https://app.netlify.com) and sign up / log in.
2. On your sites dashboard, drag this whole `site` folder onto the page where it says "Drag and drop your site output folder here."
3. Netlify gives you a live `*.netlify.app` URL within seconds. Done — the contact form and lightboxes work immediately, since everything is already wired up.
4. To use your own domain: in the site's dashboard go to **Domain settings → Add a domain**, then point your domain's DNS at Netlify (they'll show you the exact records to add wherever you bought the domain). HTTPS is issued automatically once DNS resolves.

That's it for a one-time deploy. The downside of drag-and-drop is that updating the site later means re-uploading the whole folder by hand each time.

## Setting up push-to-deploy (recommended for ongoing updates)

This is the answer to "can we have a process for future updates." The usual
setup:

1. Put this folder in a GitHub repository (you can create one at github.com and upload these files, or ask me to help set that up).
2. In Netlify: **Add new site → Import an existing project → GitHub**, pick the repo.
3. Build settings: leave the build command empty and set the publish directory to `.` (this is already in `netlify.toml`, so Netlify should pick it up automatically).
4. From then on, every time you (or I) push a change to the repo's main branch, Netlify automatically rebuilds and deploys the new version within a minute — no manual upload needed. Netlify also builds a preview for any other branch or pull request, so you can review a change before it goes live.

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
- HTTPS is automatic and free once your domain is connected on Netlify.
- `netlify.toml` sets baseline security headers (Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy) and caching rules — this requires no setup, Netlify reads it automatically on deploy.
- **One thing worth doing once you have your final domain:** log into your Web3Forms dashboard and restrict the access key to that domain. Right now the key will accept submissions from anywhere it's used, which is normal for Web3Forms but worth locking down once the domain is final.
- The Web3Forms access key in `js/contact-form.js` is meant to be public (that's how Web3Forms is designed to work — it's a routing key, not a secret like a password), but if you ever want to rotate it, it's the one line marked at the top of that file.

## Updating content later

- Text/copy changes: edit the relevant `.html` file directly — all content is plain, readable HTML.
- Images: drop a new file into `assets/img/` and update the matching `src`/`data-full` path.
- Site-wide styling: everything lives in the single `css/style.css` file.
- Adding the Consulting / AI & Innovation pages later: just ask, and I'll port them the same way these pages were built, then update the nav links across the site to point to them.
