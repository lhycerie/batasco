# BatasCo

Frontend UI/UX prototype for a Philippine legal information site. Residents describe a concern in English, Filipino, or Taglish to view matching statutes and Supreme Court rulings in plain language. Barangay admins manage curated records and review anonymous feedback.

Static prototype only: mock data, no backend, no database, and no API calls.

## Stack

- HTML5 and JavaScript
- Tailwind CSS (CDN)
- Lenis


## Pages

- `project/index.html` — Homepage, search box with animated sample prompts, stacking feature cards, and logo footer.
- `project/results.html` — Top 3 mock matched laws/cases, plain-language explanations, and PAO & IBP referrals.
- `project/about.html` — How It Works bento grid, Verified Sources, RA 10173 Data Privacy Notice, and Free Legal Aid Directory.
- `project/admin/login.html` — Barangay Admin Portal static login.
- `project/admin/dashboard.html` — Barangay Admin Dashboard, Legal Database Manager, Feedback tab with pie and bar chart analytics, and Activity Log.

## Run Locally

```bash
cd project
npx live-server
```

Open `http://localhost:8000`.

## Privacy and Disclaimer

- General Philippine legal information only, not legal advice.

## License

See [LICENSE](LICENSE).
