# X Account Checker

A mobile-friendly public-profile status checker.

## Files
- `index.html` — interface and browser-side bulk queue
- `functions/api/check.js` — Cloudflare Pages Function that requests a public X profile page

## Cloudflare Pages settings
- Framework preset: None
- Build command: leave blank
- Build output directory: `/`
- Root directory: `/`

## Important limitations
X may block, rate-limit, or change the HTML returned to automated requests. The checker therefore uses `UNKNOWN` when it cannot confidently identify a public status. It does not authenticate, use passwords, or access private account data. A `LIVE` result only means public profile metadata was returned at the time of the check, not that the account is fully functional or visible to everyone.

Bulk checking thousands of profiles may be slow and can be rate-limited. Use small batches first and comply with X terms and Cloudflare usage limits.
