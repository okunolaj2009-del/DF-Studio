# Security Policy

## Reporting a vulnerability
Please do not open a public issue for security problems. Use the repository's **Security > Report a vulnerability** button (GitHub private vulnerability reporting) to send details privately. Include the page, steps to reproduce and the browser used.

## Scope
This is a static website (HTML, CSS and JavaScript). It has no server, database, login or payment system, and stores no personal data. Bookings and enquiries are sent by the visitor to WhatsApp or email through normal links.

## Built-in protections
- Content Security Policy (meta tag in `index.html`, full version in `_headers`): scripts only from this site, no inline scripts, no plugins, framing only for Google Maps.
- No third-party JavaScript. Only Google Fonts (CSS and fonts) and the Google Maps embed are loaded from outside.
- All user-entered text is placed on the page with `textContent` or URL-encoded, never inserted as HTML.
- External links use `rel="noopener noreferrer"`.
- Referrer policy `strict-origin-when-cross-origin`.
- CodeQL scanning and Dependabot (GitHub Actions) are configured in `.github/`.
- GitHub Actions use least-privilege permissions.

## Repository hardening checklist (do once)
1. Turn on two-factor authentication for the GitHub account.
2. Settings > Branches: protect `main` (require pull request, block force pushes).
3. Settings > Code security: enable Dependabot alerts, secret scanning with push protection, and private vulnerability reporting.
4. Settings > Pages: tick **Enforce HTTPS**.
5. Never commit passwords, API keys or private files. `.gitignore` already blocks common secret files.
6. If you host on Netlify or Cloudflare Pages, the `_headers` file adds the full security headers. GitHub Pages cannot set headers, so it relies on the meta tags.

## Customer reviews
Reviews are posted to a Google Apps Script that you control, held for approval, and shown with `textContent` only. The script address is the only public detail. See `docs/REVIEWS-SETUP.md`.
