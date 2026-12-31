# 3ZERO Campus Club INTeK

Official interactive, mobile-first web application for **3ZERO Campus Club INTeK** — built as a QR-code-first digital experience for the club's physical stand and official online showcase.

## Project Structure

```text
├── index.html          # Main semantic HTML5 entry point
├── .nojekyll           # Ensures GitHub Pages serves static files directly
├── css/
│   └── styles.css      # Mobile-first responsive styles & 3ZERO visual identity
├── js/
│   ├── data.js         # Centralized club info, activities, gallery, quiz & socials
│   └── app.js          # Interactive UI, filters, quiz engine & lightbox
└── assets/
    ├── logo/           # Official 3ZERO INTeK & Global 3ZERO logos
    ├── team/           # Executive Board poster
    ├── events/         # ecofest, integration-day, team-building
    └── activities/     # eco-bins, cleanliness-campaign, octobre-rose, hpv-breast-cancer, workshops
```

## Updating Content

All text, activities, quiz questions, gallery items, and social links live in `js/data.js`. Update that file directly to add new events, dates, or photos without touching the UI code.

## License Note

The source code of this website (HTML, CSS, and JavaScript) is released under
the **MIT License** — see [LICENSE](LICENSE).

This license applies **only to the code**. It does **not** grant any rights to
reuse the club logos, student event photos, or other media assets in
`assets/`. Those images remain the property of 3ZERO Campus Club INTeK and the
people depicted in them, and may not be reused without prior written
permission from the club.

## Deploying to GitHub Pages

1. Push this repository to GitHub (`main` branch).
2. Go to **Settings → Pages → Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)`
3. Save — your site will be live at `https://<username>.github.io/<repo-name>/`.
