# UAE Daily Tools

Free daily tools for UAE expats — Dubai gold rate, prayer times, gratuity calculator, and more. Static HTML/CSS/JS, hosted free on GitHub Pages. No sign-up, no server, all calculations run in the visitor's browser.

**Live site:** https://ahmadlashari55.github.io/uae-daily-tools/

## Tools (v1 + v2 + v3 — 10 live)

| Tool | Page |
|---|---|
| Dubai Gold Rate Today + Calculator | `/gold-rate/` |
| Prayer Times Dubai | `/prayer-times-dubai/` |
| UAE Gratuity Calculator (Article 51) | `/uae-gratuity-calculator/` |
| UAE Visa Fee Calculator (ICP vs GDRFA Dubai) | `/uae-visa-fee-calculator/` |
| AED to PKR Converter | `/aed-to-pkr-converter/` |
| DEWA Bill Estimator | `/dewa-bill-estimator/` |
| UAE VAT Calculator (5%) | `/uae-vat-calculator/` |
| UAE Fuel Price Calculator (Dec 2026) | `/uae-fuel-price-calculator/` |
| Salik Toll Calculator | `/salik-toll-calculator/` |
| Zakat Calculator | `/zakat-calculator/` |

Coming next (v4): Overstay Fine Calculator, Leave Salary Calculator, Overtime Calculator, Final Settlement Calculator, Hijri Date Converter.

## Rates — how they are updated

All rates live in one file: [`data/rates.json`](data/rates.json).

- **Gold:** Dubai shop reference rate (Dubai City of Gold, via Al Romaizan). Last checked 7 Dec 2026, 12:00 GST — 24K AED 453.75, 22K AED 420.25, 21K AED 402.75, 18K AED 345.25 per gram. The shop rate excludes making charges and 5% VAT.
- **AED → PKR:** SBP interbank reference, Rs 75.25 (4 Dec 2026). Open market buying Rs 75.70 / selling Rs 76.30 (5 Dec 2026). Remittance ~Rs 75.24–75.27 (6 Dec 2026, before fees). No SBP/NBP publication on 5–7 Dec (weekend, and no new sheet by 7 Dec afternoon — SBP homepage still shows 4 Dec); next sheets expected Tue 8 Dec 2026.
- **Prayer times:** live from the free Aladhan API, with a dated fallback in `data/rates.json`.
- **Gratuity:** Federal Decree-Law No. 33 of 2021, Article 51 — 21 days' basic wage per year for the first 5 years, 30 days after, capped at 2 years' wage.
- **Visa fees:** ICP entry permit AED 300 / residence 2yr AED 400; GDRFA Dubai entry AED 210 / residence 2yr AED 240; Emirates ID AED 100/yr + AED 100 smart fee; medical Dubai AED 270/700/1,020; insurance is an estimate (MOHRE basic 320, Dubai basic ~650, Abu Dhabi 750). Last checked 6 Dec 2026.
- **DEWA:** Electricity slabs 23/28/32/38 fils per kWh (0–2000 / 2001–4000 / 4001–6000 / above 6000); water AED 7.70/8.80/10.12 per m³ (0–27 / 27–54 / above 54); fuel surcharge Dec 2026: 6 fils/kWh + AED 1.10/m³; sewerage AED 4.40/m³; housing fee 5% of annual rent ÷ 12; VAT 5% on slabs + surcharge + meter charges. Last checked 6 Dec 2026.
- **VAT:** Standard rate 5% since 1 Jan 2018 (Federal Decree-Law No. 8 of 2017, Art. 3). Zero-rated (Art. 45): exports, international transport, investment-grade precious metals, first supply of new residential building, designated education/healthcare, crude oil & gas. Exempt (Art. 46, 4 categories): margin-based financial services, residential buildings after first supply, bare land, local passenger transport. Registration: mandatory AED 375,000 / voluntary AED 187,500. Last checked 6 Dec 2026.
- **Fuel (December 2026, announced 30 Nov 2026, valid 1–31 Dec 2026):** Super 98 AED 3.28, Special 95 AED 3.16, E-Plus 91 AED 3.09, Diesel AED 4.24 per litre (all incl. 5% VAT). Next update: January 2027 prices announced 31 Dec 2026. Source: UAE Fuel Price Committee (MoEI), via Gulf Business.
- **Salik (incl. 5% VAT from 1 Jun 2026):** Peak AED 6.30 (Mon–Sat 6–10am & 4–8pm), off-peak AED 4.20 (10am–4pm & 8pm–1am), Sunday flat AED 4.20 (6am–1am), free 1–6am daily. 10 gates. Al Safa North+South (and Al Mamzar North+South) in one direction within one hour = charged once. Variable pricing since 31 Jan 2025. Sources: dubai.ae + Gulf News 22 May 2026 (salik.ae returned 403 to the text fetcher — re-check in a live browser). Last checked 6 Dec 2026.
- **Zakat:** 2.5% of zakatable wealth held for one lunar year. Nisab: 85 g gold = AED 38,568.75 (85 × 453.75, site gold rate 7 Dec 2026) or 595 g silver = AED 3,254.65 (595 × 5.47, MeltValue indicative silver price 6 Dec 2026 — silver price is source-dependent, AED 5.14–5.49/g that week, editable on the page). Scholars differ on gold vs silver nisab; page defaults to gold per UAE Awqaf. Last checked 7 Dec 2026.

Every tool page shows its source and last-checked date. Update `data/rates.json` each morning and the whole site picks up the new rates.

## Tech

Pure HTML/CSS/vanilla JS. No build step, no database, no tracking. Deploy: push to `main` and GitHub Pages serves it.

Made by Muhammad Ahmad Raza (Rahim Yar Khan, Pakistan). Also runs [Pak Free Tools](https://ahmadlashari55.github.io/pak-free-tools/).
