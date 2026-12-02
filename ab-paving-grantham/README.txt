AB Paving (Grantham) — Elm website
==================================
Built 2 December 2026 by GetMyWebsite from the approved Elm template.

Open locally: extract the ZIP and open index.html (all links and assets are relative).
Intended preview path: https://preview.getmywebsite.uk/ab-paving-grantham/
Canonical, Open Graph, Twitter/X, schema and sitemap URLs already point to that path.
Social image: https://preview.getmywebsite.uk/ab-paving-grantham/assets/ab-paving-grantham-social.jpg (1200 x 630)

Pages (11): index.html, resin-driveways.html, block-paving-driveways.html, patios.html,
porcelain-patios.html, dropped-kerbs.html, turfing-and-garden-makeovers.html, projects.html,
service-areas.html, contact.html, privacy.html. Plus robots.txt, sitemap.xml, script.js, style.css.

Business details used: AB Paving, Grantham. Call +44 7517 247473. WhatsApp wa.me/447517247473
(listed as WhatsApp on the AB Paving Facebook About tab). Email abpavinggrantham@outlook.com.
Facebook: https://www.facebook.com/people/AB-Paving/61568845444998/
Claims used come only from the business's own Facebook posts and intro: free quotes, free design
service, samples of all products, fully insured, Trusted Local Trader. No reviews, prices,
guarantees or years of experience are stated. Service area: Grantham only.
Photos and logo were supplied by Kieran from AB Paving's Facebook page (2 Dec 2026).

Checks done on the files and in headless Chrome (desktop 1366px, mobile 390px):
[x] Call links use tel:+447517247473 everywhere.
[x] WhatsApp links use https://wa.me/447517247473. The quote form builds a WhatsApp draft with
    service, name, phone, email, postcode and details. Tested by capturing the URL; no message sent.
    Service pages preselect their service; contact.html?service=... also preselects.
[x] Fixed header stays at the top while scrolling (desktop and mobile).
[x] Round logo overlaps header and hero and keeps its position relative to the header while scrolling.
[x] Floating Call/WhatsApp are hidden (display:none, not focusable) until the whole hero has
    scrolled past, then appear, and hide again when scrolling back up.
    (privacy.html is shorter than the hero plus viewport on desktop, so the bar never appears there. That's expected.)
[x] Social image decodes at exactly 1200 x 630 and is referenced by og:image, og:image:secure_url and
    twitter:image on every page.
[ ] After upload: open the public page and a service page, and fetch the social image URL
    (it must return image/jpeg without login).
[ ] Real-device WhatsApp test (opening the draft in the app) — not performed.

Launch (only after the client agrees and the live domain is confirmed):
1. Work on a copy of this folder.
2. Run: python3 configure-launch.py https://www.the-live-domain.co.uk/
   This swaps every preview URL for the live URL and changes noindex to index in all pages,
   robots.txt and sitemap.xml.
3. Upload, then verify the live pages, metadata and the social image URL; submit sitemap.xml in
   Search Console.
