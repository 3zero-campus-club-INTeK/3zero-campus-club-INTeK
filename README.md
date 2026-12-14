# 3ZERO Campus Club INTeK

Official website of **3ZERO Campus Club INTeK** (Institut National des Technologies et des Sciences du Kef) — presenting the club's vision, poles, activities, events, photo gallery, and interactive 3ZERO quiz, built around the global **3ZERO** pillars: **Zero Exclusion · Zero Carbon · Zero Poverty**.

## Live Website

- **GitHub Pages:** `https://3zero-campus-club-intek.github.io/3zero-campus-club-INTeK/`
- **Official Global 3ZERO:** [3zero.org](https://www.3zero.org)
- **Official INTeK Club Page:** [intek.rnu.tn](https://intek.rnu.tn/fr/article/716/3zero-campus-club-intek)

## Project Structure

```text
├── index.html          # Main semantic HTML5 entry point
├── .nojekyll           # Ensures GitHub Pages serves static files directly
├── css/
│   └── styles.css      # Responsive styles & official 3ZERO visual identity
├── js/
│   ├── data.js         # Centralized club info, activities, gallery, quiz & socials
│   └── app.js          # Interactive UI, filters, quiz engine & lightbox
└── assets/
    ├── logo/           # Official 3ZERO INTeK & Global 3ZERO logos
    ├── team/           # Executive Board poster
    ├── events/         # convergences-tunisie, esma3ha, 16-days-activism, kickoff-2026-2027, ecofest, integration-day, team-building
    └── activities/     # eco-bins, cleanliness-campaign, octobre-rose, hpv-breast-cancer, workshops, it-house-collab
```

## Updating Content

All club details, activities, quiz questions, gallery photos, and social links live in `js/data.js`. Update that file directly to add new events, dates, or photos without touching the UI code.

## Deploying to GitHub Pages

1. Push updates to the `main` branch.
2. In **Settings → Pages → Build and deployment**, set **Source** to `Deploy from a branch` (`main` / `/ (root)`).
3. GitHub Pages automatically rebuilds and publishes the updated site.
