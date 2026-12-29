# ⏳ AgeNova

A responsive age calculator with a members area for health and date tools. It is built with plain HTML, CSS and JavaScript in a single file, with no dependencies or build step.

## Features

### Public calculator
- Exact age in years, months and days, on any chosen date
- Total months, weeks, days, hours, minutes and seconds (hours and below are based on whole days)
- Day of birth, zodiac sign and next birthday, with a live countdown
- Copy, share and print results
- Light and dark themes
- FAQ section

### Members dashboard
| Tool | What it does |
|---|---|
| Age Calculator | Detailed age breakdown |
| BMI Calculator | Metric or imperial, using adult BMI categories |
| Pregnancy Age | Gestational age from last menstrual period or due date (280-day method) |
| Water Intake | Estimate of 0.033 L per kg of body weight |
| Reference Weight | Weight range for BMI 18.5–24.9 |
| BMR Estimate | Mifflin-St Jeor equation |
| Date Difference | Days between two dates |

## Deployment

Upload `index.html` to any static host, such as GitHub Pages, Netlify or Vercel. Use HTTPS, because account creation and sign-in rely on the Web Crypto API.

## Data and privacy

Calculations run in the browser, and the page does not upload any data. It stores the following on your device:

| Data | Storage |
|---|---|
| Accounts (email, salt, password hash) | `localStorage` |
| Sign-in session | `sessionStorage`, or `localStorage` for 30 days if "Keep me signed in" is ticked |
| Theme preference | `localStorage` |

Using **Share** sends your age result to the app you choose.
