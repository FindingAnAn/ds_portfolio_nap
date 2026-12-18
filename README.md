# Nguyen Anh Phuong - Data Science Portfolio

A static portfolio website presenting my work in data science, machine learning, and applied research.

## Featured Projects

- **B2B Churn Warning System** - Rank active accounts for monthly outreach using XGBoost. Select the call threshold with F0.5 and evaluate ranking with average precision.
- **Gold Futures Forecasting** - Ten-session GC=F forecasts with PySpark, nine models and a last-close benchmark.
- **Respiratory Disease Classification** - FPGA-based research published in IEEE Access.

## Run Locally

```bash
node serve-static.js
```

Open `http://127.0.0.1:4173`.

## Profile Photo

Keep exactly one image inside `assets/profile-photo/`. The filename may change.
The local preview and Vercel build automatically update the image path in
`index.html`.

To update the path without starting the preview server:

```bash
node scripts/sync-profile-photo.js
```

The site is built with HTML, CSS, and vanilla JavaScript. Vercel runs the
profile-photo sync step before serving the static files.
