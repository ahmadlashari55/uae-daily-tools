# UAE Daily Tools

Free daily tools for UAE expats — Dubai gold rate, prayer times, gratuity calculator, and more. Static HTML/CSS/JS, hosted free on GitHub Pages. No sign-up, no server, all calculations run in the visitor's browser.

**Live site:** https://ahmadlashari55.github.io/uae-daily-tools/

![UAE Daily Tools](og-image.png)

## Tools (v1 + v2 + v3 + v4 + Hijri — 15 live)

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
| UAE Overstay Fine Calculator (AED 50/day) | `/overstay-fine-calculator/` |
| UAE Leave Salary Calculator (Article 29) | `/leave-salary-calculator/` |
| UAE Overtime Calculator (Article 19) | `/overtime-calculator/` |
| UAE Final Settlement Calculator (Articles 51 + 53) | `/final-settlement-calculator/` |
| Hijri Date Converter (Umm al-Qura, both directions) | `/hijri-date-converter/` |

All planned tools are now live — nothing remains in the coming-next list. The AED→PKR converter also has six amount pages (100, 500, 1000, 4500, 5000 and 7500 AED to PKR).

## Screenshots

![UAE Daily Tools homepage](screenshots/homepage.png)

![Gold Rate UAE](screenshots/gold-rate.png)

![UAE Gratuity Calculator](screenshots/gratuity-calculator.png)

## Rates — how they are updated

All rates live in one file: [`data/rates.json`](data/rates.json).

- **Gold:** Dubai shop reference rate (Dubai City of Gold, via Al Romaizan). Last checked 18 Dec 2026, 09:10 GST — 24K AED 442.50, 22K AED 409.75, 21K AED 392.75, 18K AED 336.75 per gram. The shop rate excludes making charges and 5% VAT.
- **AED → PKR:** SBP interbank reference, Rs 75.21 (17 Dec 2026 sheet, M2M USD 276.2022; SBP AED column 75.2021 — site peg figure USD ÷ 3.6725 rounds to 75.21). NBP TT buying Rs 75.17 / selling Rs 75.31 (17 Dec 2026). Open market buying Rs 76.14 / selling Rs 76.74 (ECAP close, 17 Dec 2026). Remittance ~Rs 75.24–75.27 (6 Dec 2026, before fees). Next SBP sheet expected tonight, Fri 18 Dec 2026 ~23:54 PKT.
- **Prayer times:** live from the free Aladhan API, with a dated fallback in `data/rates.json`.
- **Gratuity:** Federal Decree-Law No. 33 of 2021, Article 51 — 21 days' basic wage per year for the first 5 years, 30 days after, capped at 2 years' wage.
- **Visa fees:** ICP entry permit AED 300 / residence 2yr AED 400; GDRFA Dubai entry AED 210 / residence 2yr AED 240; Emirates ID AED 100/yr + AED 100 smart fee; medical Dubai AED 270/700/1,020; insurance is an estimate (MOHRE basic 320, Dubai basic ~650, Abu Dhabi 750). Last checked 6 Dec 2026.
- **DEWA:** Electricity slabs 23/28/32/38 fils per kWh (0–2000 / 2001–4000 / 4001–6000 / above 6000); water AED 7.70/8.80/10.12 per m³ (0–27 / 27–54 / above 54); fuel surcharge Dec 2026: 6 fils/kWh + AED 1.10/m³; sewerage AED 4.40/m³; housing fee 5% of annual rent ÷ 12; VAT 5% on slabs + surcharge + meter charges. Last checked 6 Dec 2026.
- **VAT:** Standard rate 5% since 1 Jan 2018 (Federal Decree-Law No. 8 of 2017, Art. 3). Zero-rated (Art. 45): exports, international transport, investment-grade precious metals, first supply of new residential building, designated education/healthcare, crude oil & gas. Exempt (Art. 46, 4 categories): margin-based financial services, residential buildings after first supply, bare land, local passenger transport. Registration: mandatory AED 375,000 / voluntary AED 187,500. Last checked 6 Dec 2026.
- **Fuel (December 2026, announced 30 Nov 2026, valid 1–31 Dec 2026):** Super 98 AED 3.28, Special 95 AED 3.16, E-Plus 91 AED 3.09, Diesel AED 4.24 per litre (all incl. 5% VAT). Next update: January 2027 prices announced 31 Dec 2026. Source: UAE Fuel Price Committee (MoEI), via Gulf Business.
- **Salik (incl. 5% VAT from 1 Jun 2026):** Peak AED 6.30 (Mon–Sat 6–10am & 4–8pm), off-peak AED 4.20 (10am–4pm & 8pm–1am), Sunday flat AED 4.20 (6am–1am), free 1–6am daily. 10 gates. Al Safa North+South (and Al Mamzar North+South) in one direction within one hour = charged once. Variable pricing since 31 Jan 2025. Sources: dubai.ae + Gulf News 22 May 2026 (salik.ae returned 403 to the text fetcher — re-check in a live browser). Last checked 6 Dec 2026.
- **Zakat:** 2.5% of zakatable wealth held for one lunar year. Nisab: 85 g gold = AED 37,612.50 (85 × 442.50, site gold rate 18 Dec 2026) or 595 g silver = AED 3,004.75 (595 × 5.05, MeltValue indicative silver price 18 Dec 2026 — silver price is source-dependent and editable on the page). Scholars differ on gold vs silver nisab; page defaults to gold per UAE Awqaf. Last checked 18 Dec 2026.
- **Overstay fine:** flat AED 50/day for visit, tourist and residence visas, no cap. Visit/tourist: no grace period. Residence grace by category — ICP: 180 days Golden/Green/Blue + families, 90 days skilled levels 1–3 + property owners, 60 days guarantor/host permits, 30 days all other; GDRFA Dubai states 60 days for most residence categories (conflict flagged on the page). Exit permit (over 30 days overstay) commonly quoted ~AED 250–300 — estimate, not added to the total. Last checked 7 Dec 2026.
- **Leave salary (Article 29):** 30 calendar days/year after 1 year; 2 days/month for 6–12 months; none under 6 months; pro-rata part-year at end. Leave taken: full wage (basic + allowances). Encashment at end: basic salary only (Art. 29(9), Reg. Art. 19(2)). Daily rate = monthly ÷ 30. Carry forward max 50% (Reg. Art. 19(1)). Last checked 7 Dec 2026.
- **Overtime (Articles 17, 19, 67):** normal max 8 hrs/day, 48/week (Ramadan 6/day, 36/week). OT max 2 hrs/day, total ≤144 hrs/3 weeks. Day OT 1.25×, night OT (10 PM–4 AM) 1.5× except shift workers (1.25×); rest day / public holiday: day off or day's wage + 50%. Hourly rate = basic ÷ 30 ÷ 8 — convention (law prescribes no hourly formula). Night window is 10 PM, NOT 9 PM (old repealed law). Last checked 7 Dec 2026.
- **Final settlement (Articles 13(12), 25, 29(9), 43(3), 51, 53):** unpaid salary (full wage ÷ 30 × days) + gratuity (Art. 51) + unused leave (basic ÷ 30 × days) + notice pay (full wage for unserved days) + return ticket (employer pays unless worker joins another employer or termination was worker's fault) + other dues − lawful deductions only (Art. 25). Payable within 14 days (Art. 53). DIFC uses DEWS, not this formula. Last checked 7 Dec 2026.
- **Hijri date converter (Umm al-Qura):** converts both ways (Gregorian ↔ Hijri) in the browser, using the Umm al-Qura calendar built into the browser (Intl `islamic-umalqura`), the same basis as the Aladhan API and the prayer-times page; the tabular (Kuwaiti) algorithm is the fallback for old browsers. Verified against the Aladhan API for 30+ dates: 9 Dec 2026 = 29 Jumada al-Akhirah 1448, 1 Jan 2000 = 24 Ramadan 1420, 1 Ramadan 1448 = 8 Feb 2027, 1 Shawwal 1448 = 9 Mar 2027, 10 Dhul-Hijjah 1448 = 16 May 2027, 1 Muharram 1449 = 6 Jun 2027. The pure tabular algorithm differs from Umm al-Qura by one day on some dates, so it is NOT used as the primary method. The page states clearly that the official UAE date follows the moon sighting (Awqaf) and can differ by one day. Last checked 9 Dec 2026.

Every tool page shows its source and last-checked date. Update `data/rates.json` each morning and the whole site picks up the new rates.

## Tech

Pure HTML/CSS/vanilla JS. No build step, no database, no tracking. Deploy: push to `main` and GitHub Pages serves it.

## Run locally

```bash
git clone https://github.com/ahmadlashari55/uae-daily-tools.git
cd uae-daily-tools
python3 -m http.server 8000
```

Then open http://localhost:8000

## License

MIT — see [LICENSE](LICENSE).

Made by Muhammad Ahmad Raza (Rahim Yar Khan, Pakistan). Also runs [Pak Free Tools](https://ahmadlashari55.github.io/pak-free-tools/).
