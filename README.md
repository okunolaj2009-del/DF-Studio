# DF+ Studio website

Minimal black and white photography studio website for DF+ Studio, Ibadan. Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Pages
- Home: hero, 5.0 rating card, studio section, selected work
- Portfolio: full-size showcase photos with quotes, plus DF+ Photography, DF+ Event Solutions and DF+ Academy with enquiry buttons
- Gallery: all photos with captions and full-screen view
- Prices: Events, NYSC POP, Convocation, Little Moment, Family, Celebration and 360 Photobooth packages (all category buttons always visible)
- The DF+ Experience: how a session works (#experience)
- Home also has a Rate us on Google button and a FAQ, which is repeated on the Prices page
- Creative Director: portrait and biography page (#director)
- Contact: phone, WhatsApp, email, hours, Google Maps, message form
- Booking pop-up with WhatsApp confirmation

## Structure
```
index.html
css/style.css
js/main.js
js/config.js              site settings (Google review link)
assets/images/            showcase photos, gallery/ and director.webp
assets/audio/ambient.mp3  background music (tap Play music button)
assets/favicon.svg
_headers                  security headers for Netlify / Cloudflare Pages
SECURITY.md               security policy and hardening checklist
.github/                  CodeQL, Pages deploy, Dependabot
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy on GitHub Pages
1. Push this folder to a GitHub repository (branch `main`).
2. Settings > Pages > Source: **GitHub Actions**. The included workflow publishes only the public site files.
3. Tick **Enforce HTTPS**. Your site will be live at `https://<username>.github.io/<repo>/`.
4. Follow the checklist in `SECURITY.md`.

## Edit content
- Packages and prices: the `C` list in `js/main.js`.
- Portfolio quotes: the `G` list. Gallery photos and captions: the `GL` list. Services: the `SV` list.
- Phone, WhatsApp, email and hours: search for `2348034327804` and `defunconnectplus@gmail.com` in `index.html` and `js/main.js`.
- If you add a new external service (analytics, fonts, maps), add its address to the Content Security Policy in `index.html` and `_headers`.
- Colours and spacing: the variables at the top of `css/style.css`.

Pages use hash links (`#home`, `#gallery`, `#photos`, `#prices`, `#contact`), so no server setup is needed and the back button stays inside the site.

All photos and brand material belong to DF+ Studio. All rights reserved.

## Domain and search (dfplusstudio.com.ng)
1. At your domain registrar, add four `A` records for `@` pointing to GitHub Pages (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a `CNAME` record for `www` pointing to `<username>.github.io`. Check GitHub's "Managing a custom domain for GitHub Pages" page for the current addresses.
2. In the repo go to Settings > Pages > Custom domain, enter `dfplusstudio.com.ng`, save, then tick **Enforce HTTPS** once it becomes available.
3. In Google Search Console add the domain, verify it with the DNS record Google gives you, then submit `https://dfplusstudio.com.ng/sitemap.xml` and request indexing of the homepage.
4. Create a Google Business Profile and put the website link on it and in the Instagram bio.

The page already includes the title, description, canonical link, social share preview (`assets/og-image.jpg`), business details for Google (JSON-LD), `robots.txt` and `sitemap.xml`.

## Background music
- The Play music button (bottom right) starts `assets/audio/ambient.mp3` with a slow fade-in at a soft volume (plain HTML audio, works on file:// and on the hosted site). Sound never starts by itself, which keeps it friendly on phones and browsers.
- It keeps playing across pages, pauses when the visitor leaves the tab, and loops softly.
- To change the track, replace the file (keep the same name, MP3, ideally under 3 MB). Only use music you own or that is royalty-free, and keep proof of the licence.

## Search keywords (SEO)
Google ignores the old "keywords" tag, so the phrases are placed where Google actually reads them:
- Page title, description and the line above the hero heading (Photography Studio in Ibadan).
- A "Photography services in Ibadan" section on the homepage, with one heading per phrase: photography studio, photoshoot studio, birthday, family, kids, graduation, maternity, portrait, event and 360 photobooth rental.
- Photo descriptions (image alt text) and the business details in the page code (JSON-LD).
- To change a phrase, edit the section in `index.html`, the `alt` text in `js/main.js`, and the `keywords` list in the JSON-LD block.

Only the homepage is indexed, so the keyword text lives there. On your Google Business Profile, choose the categories Photography studio, Photographer and Event photographer, and add each service by name.

## Rate us on Google button
The homepage button opens your Google review page. Until you add your link it opens a Google Maps search for the studio.
1. On your phone or laptop, search for your business on Google while signed in to the Google account that manages it.
2. Choose **Ask for reviews** (or in the Google Business Profile app, **Get more reviews**) and copy the link. It looks like `https://g.page/r/XXXX/review`.
3. Open `js/config.js` and paste it: `window.DFCONFIG={googleReviewUrl:'https://g.page/r/XXXX/review'};`
4. Commit and push to GitHub.
Only Google addresses (g.page, search.google.com, google.com, maps.app.goo.gl, g.co) are accepted, so nothing else can be injected.
