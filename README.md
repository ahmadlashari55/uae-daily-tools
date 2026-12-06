# UAE Daily Tools

Free daily tools for UAE expats — Dubai gold rate, prayer times, gratuity calculator, and more. Static HTML/CSS/JS, hosted free on GitHub Pages. No sign-up, no server, all calculations run in the visitor's browser.

**Live site:** https://ahmadlashari55.github.io/uae-daily-tools/

## Tools (v1 + v2 — 6 live)

| Tool | Page |
|---|---|
| Dubai Gold Rate Today + Calculator | `/gold-rate/` |
| Prayer Times Dubai | `/prayer-times-dubai/` |
| UAE Gratuity Calculator (Article 51) | `/uae-gratuity-calculator/` |
| UAE Visa Fee Calculator (ICP vs GDRFA Dubai) | `/uae-visa-fee-calculator/` |
| AED to PKR Converter | `/aed-to-pkr-converter/` |
| DEWA Bill Estimator | `/dewa-bill-estimator/` |

Coming next (v3): UAE VAT Calculator, Fuel Price + Tank Cost, Salik Toll Calculator, Zakat Calculator.

## Rates — how they are updated

All rates live in one file: [`data/rates.json`](data/rates.json).

- **Gold:** Dubai shop reference rate (Dubai City of Gold, via Al Romaizan). Last checked 6 Dec 2026, 08:00 GST — 24K AED 457.25, 22K AED 423.50, 21K AED 406.00, 18K AED 348.00 per gram. The shop rate excludes making charges and 5% VAT.
- **AED → PKR:** SBP interbank reference, Rs 75.25 (4 Dec 2026). Open market buying Rs 75.70 / selling Rs 76.30 (5 Dec 2026). Remittance ~Rs 75.24–75.27 (6 Dec 2026, before fees). No SBP/NBP publication on 5–6 Dec (weekend); next sheets expected Mon 8 Dec 2026.
- **Prayer times:** live from the free Aladhan API, with a dated fallback in `data/rates.json`.
- **Gratuity:** Federal Decree-Law No. 33 of 2021, Article 51 — 21 days' basic wage per year for the first 5 years, 30 days after, capped at 2 years' wage.
- **Visa fees:** ICP entry permit AED 300 / residence 2yr AED 400; GDRFA Dubai entry AED 210 / residence 2yr AED 240; Emirates ID AED 100/yr + AED 100 smart fee; medical Dubai AED 270/700/1,020; insurance is an estimate (MOHRE basic 320, Dubai basic ~650, Abu Dhabi 750). Last checked 6 Dec 2026.
- **DEWA:** Electricity slabs 23/28/32/38 fils per kWh (0–2000 / 2001–4000 / 4001–6000 / above 6000); water AED 7.70/8.80/10.12 per m³ (0–27 / 27–54 / above 54); fuel surcharge Dec 2026: 6 fils/kWh + AED 1.10/m³; sewerage AED 4.40/m³; housing fee 5% of annual rent ÷ 12; VAT 5% on slabs + surcharge + meter charges. Last checked 6 Dec 2026.

Every tool page shows its source and last-checked date. Update `data/rates.json` each morning and the whole site picks up the new rates.

## Tech

Pure HTML/CSS/vanilla JS. No build step, no database, no tracking. Deploy: push to `main` and GitHub Pages serves it.

Made by Muhammad Ahmad Raza (Rahim Yar Khan, Pakistan). Also runs [Pak Free Tools](https://ahmadlashari55.github.io/pak-free-tools/).
