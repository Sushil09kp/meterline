# Architecture: Meterline

## 1. System overview

Meterline is a React and TypeScript app that estimates LLM API costs and shows savings opportunities. User interface, deterministic cost logic, AI intake and persistence are kept separate.

## 2. System diagram

```mermaid
flowchart TD
    U[User] --> R[React app]
    R -->|manual entry| W[Workload state, saved in browser]
    R -->|plain English| E[POST /api/extract]
    E --> Q[Quota check]
    Q --> G[Groq]
    G --> V[Validate reply]
    V -->|user reviews and edits| W
    W --> C[Shared cost engine]
    C --> O[Recommendations and savings]
    W -->|save with consent| P[POST /api/report]
    P --> I[Validate and recalculate]
    I --> D[(Neon PostgreSQL)]
    L[Visitor opens /r/:id] --> S[api/share]
    S --> D
    S --> H[Public HTML report]
```

The quota counters are also stored in Neon.

## 3. Data flow

**Intake.** Users fill in the form or describe their workload in plain English. The text is checked on the server, counted against the quota, and sent to Groq with a 10-second timeout. The reply is validated before it reaches the browser, and the user reviews it. If any step fails, the manual form still works.

**Calculation.** Costs are computed by shared TypeScript code, never by the AI. Levers are applied in this order so that savings are not counted twice:

1. Baseline: current model at list price, assuming no caching or batching today.
2. Model choice: the cheapest model at list price that meets the required quality tier.
3. Caching: applied to the recommended model.
4. Batch discount: applied to the delay-tolerant share of the cost after caching.

Routing and Meterline's committed-capacity discount are not yet applied.

**Saving.** `POST /api/report` validates the workload lines, recalculates savings on the server and stores both under a random ID.

**Sharing.** `/r/:id` is rewritten to `api/share`, which reads the report from Neon, validates it again and renders plain HTML with social metadata. No email or company data is collected or shown.

## 4. Technology choices

| Technology | Why |
|---|---|
| React + TypeScript | Component UI and typed logic shared with the server |
| Vite | Fast development and small production builds |
| Tailwind CSS | Styling without a prebuilt template |
| Vercel Functions | Keeps API keys on the server, no server to manage |
| Neon PostgreSQL | Serverless Postgres with a free tier |
| Groq | Hosted model for turning text into form fields |
| Vitest and GitHub Actions | Tests locally and on every push |

## 5. Cost and latency controls

- The Groq key is used only on the server.
- Input length is checked before the provider is called.
- Extraction is limited to 8 requests per visitor and 80 sitewide per UTC day, which caps the number of AI calls.
- IP addresses are stored only as salted hashes.
- If the quota check fails, AI extraction is switched off and users are sent to the form.
- The cap is on request count; actual provider spend is not measured.
- Public pages are cached at the edge for 5 minutes.

## 6. Scaling to 10,000 reports per day

10,000 a day is about 0.12 saves per second on average, so peaks matter more than the average.

1. Raise the sitewide report limit, currently 1,000 per day.
2. Replace the single sitewide counter row if it becomes a write bottleneck.
3. Delete old usage rows and set a retention period for reports.
4. Cache public pages longer, since saved reports do not change often.
5. Add monitoring for latency, errors and database usage.
6. Load-test before increasing traffic.
7. Move emails to a queue once email delivery is added.

## 7. Current limitations

Routing, the committed-capacity discount, lead capture, report emails and a generated Open Graph image are not yet implemented.