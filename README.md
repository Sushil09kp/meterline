# Meterline: LLM Cost Optimizer

Meterline helps developers and engineering teams estimate their monthly LLM API spend and find savings through model selection, prompt caching and batch processing. Describe your workload in plain English or enter it manually, review the values, and get a cost analysis you can share.

**Live application:** https://meterline-eosin.vercel.app/

## Screenshots

![Workload input](docs/screenshots/workload-input.png)
![Cost analysis](docs/screenshots/cost-analysis.png)
![Shared report](docs/screenshots/share-report.png)

## Demo video

[Watch the walkthrough](PASTE_VIDEO_URL_HERE)

## Features

- Analysis of multiple workloads, with manual entry and editing
- Plain-English workload extraction using Groq, reviewed before calculation
- Workload persistence in the browser
- Deterministic cost calculations and model recommendations
- Savings breakdown by optimization lever
- Shareable public report URLs

## Tech stack

React, TypeScript, Vite, Tailwind CSS, Vercel serverless functions, Neon PostgreSQL, Groq API, Vitest, GitHub Actions

## Quick start

Requirements: Node.js, npm, a Neon PostgreSQL database and a Groq API key.

```bash
git clone https://github.com/Sushil09kp/meterline.git
cd meterline
npm install
```

Create `.env.local`:

```bash
DATABASE_URL=your_neon_database_url
GROQ_API_KEY=your_groq_api_key
RATE_LIMIT_SALT=your_private_random_salt
```

Never commit this file. Apply `server/schema.sql` in the Neon SQL editor, then start the app:

```bash
npx vercel dev   # frontend and API functions
npm run dev      # frontend only; /api routes will not work
```

Checks:

```bash
npm test
npm run lint
npm run build
```

## Deploy

1. Import the GitHub repository into Vercel.
2. Add the three environment variables in the Vercel project settings.
3. Apply `server/schema.sql` to the Neon database.
4. Deploy, then check `/api/health`.

## Decisions

1. **Deterministic math over LLM math.** Costs and recommendations are plain code, so they are testable and repeatable. The trade-off is that prices and model tiers must be maintained by hand.
2. **AI only for intake, with user review.** Groq turns a description into form fields. This adds a review step, but a wrong guess is visible before it affects a number.
3. **Server recalculates shared savings.** The report API validates inputs and computes savings itself instead of trusting the browser. This costs an extra computation and keeps shared figures consistent.
4. **Public links require consent.** Reports need no login, so anyone with the link can view them. The user must tick a consent box first, which adds one click.
5. **Daily request caps to bound LLM cost.** Extraction is limited per visitor and sitewide. A busy day can turn some users away, who can still use the manual form.

## Known limitations

- Routing and Meterline committed-capacity savings are not yet applied.
- Lead capture and report emails are not yet implemented.
- Shared links have text social metadata but no generated Open Graph image.