# UAE Daily Tools

Free daily tools for UAE expats — Dubai gold rate, prayer times, gratuity calculator, and more. Static HTML/CSS/JS, hosted free on GitHub Pages. No sign-up, no server, all calculations run in the visitor's browser.

**Live site:** https://ahmadlashari55.github.io/uae-daily-tools/

## Tools (v1)

| Tool | Page |
|---|---|
| Dubai Gold Rate Today + Calculator | `/gold-rate/` |
| Prayer Times Dubai | `/prayer-times-dubai/` |
| UAE Gratuity Calculator (Article 51) | `/uae-gratuity-calculator/` |
| Visa Fee Calculator | Coming soon |
| AED to PKR Converter | Coming soon |
| DEWA Bill Estimator | Coming soon |

## Rates — how they are updated

All rates live in one file: [`data/rates.json`](data/rates.json).

- **Gold:** Dubai shop reference rate (Dubai City of Gold, via Al Romaizan). Last checked 6 Dec 2026, 08:00 GST — 24K AED 457.25, 22K AED 423.50, 21K AED 406.00, 18K AED 348.00 per gram. The shop rate excludes making charges and 5% VAT.
- **AED → PKR:** SBP interbank reference, Rs 75.25 (4 Dec 2026).
- **Prayer times:** live from the free Aladhan API, with a dated fallback in `data/rates.json`.
- **Gratuity:** Federal Decree-Law No. 33 of 2021, Article 51 — 21 days' basic wage per year for the first 5 years, 30 days after, capped at 2 years' wage.

Every tool page shows its source and last-checked date. Update `data/rates.json` each morning and the whole site picks up the new rates.

## Tech

Pure HTML/CSS/vanilla JS. No build step, no database, no tracking. Deploy: push to `main` and GitHub Pages serves it.

Made by Muhammad Ahmad Raza (Rahim Yar Khan, Pakistan). Also runs [Pak Free Tools](https://ahmadlashari55.github.io/pak-free-tools/).
