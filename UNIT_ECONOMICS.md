Meterline — Unit Economics

1. Business Model

Meterline is designed as a potential SaaS product for companies that use Large Language Model APIs.

The initial product provides workload-based cost analysis and optimization recommendations. A future commercial model could combine a free usage tier with paid plans for teams requiring more frequent analyses, saved reports, and advanced reporting.

This is a proposed business model, not an existing revenue stream.

2. Main Cost Drivers

The main operating costs are expected to include:

- LLM extraction requests through Groq.
- Database storage and queries through Neon.
- Hosting and serverless execution through Vercel.
- Email delivery for future lead notifications.
- Development, monitoring, and maintenance.

The deterministic cost engine runs within the application and does not require a separate LLM request for every calculation.

3. Illustrative Revenue Model

The following prices are hypothetical planning assumptions, not launched subscription prices.

Plan| Illustrative monthly price| Intended customer
Free| $0| Individual developers
Starter| $19| Small teams
Growth| $49| Growing AI startups
Business| Custom| Larger engineering teams

Paid plans would need clear usage limits and feature boundaries.

4. Illustrative Monthly Revenue

Assume a hypothetical early-stage scenario:

- 20 Starter customers.
- 10 Growth customers.
- No Business customers.

Calculation:

20 × $19 = $380

10 × $49 = $490

Illustrative monthly recurring revenue:

$380 + $490 = $870 MRR

This is a scenario for planning only. It is not actual revenue or evidence of paying customers.

5. Cost and Gross Margin Framework

Monthly gross profit can be calculated as:

Gross Profit = Revenue − Direct Service Costs

Gross Margin = (Gross Profit / Revenue) × 100

Direct service costs should include the actual cost of hosting, database usage, AI extraction, and email delivery attributable to customers.

Actual gross margin cannot be established until production usage and vendor bills are measured.

6. LLM Cost Control

Meterline should keep extraction costs predictable through:

- Input length limits.
- Per-visitor request quotas.
- Site-wide request quotas.
- Server-side API execution.
- Structured output validation.
- Deterministic calculations outside the LLM.

A hard daily monetary spend cap must be implemented and verified before claiming that a fixed AI budget is guaranteed.

7. Customer Acquisition

Initial acquisition should focus on founder-led outreach and developer communities rather than expensive advertising.

Customer acquisition cost (CAC) should be calculated as:

CAC = Total Sales and Marketing Spend / Number of New Paying Customers

Payback Period = CAC / Monthly Gross Profit per Customer

These metrics should be measured using real customer and expense data.

8. Financial Risks

Important risks include changing provider prices, unexpected AI usage, infrastructure scaling costs, free-tier abuse, and customers not achieving enough savings to justify a subscription.

Meterline should validate willingness to pay and actual customer savings before finalizing pricing.

9. Next Steps

The next stage is to collect genuine customer feedback, measure infrastructure costs, verify AI request costs, and test whether customers value recurring optimization reports.

All financial projections should be replaced with measured data as the product gains real usage.