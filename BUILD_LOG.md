# Meterline — Development Build Log

## Day 1 — 2026-12-12

**Hours worked:** 5.5 hours

**Shipped today:**

- Reviewed the assignment requirements and understood the expected deliverables.
- Researched the LLM Cost Optimizer concept and its real-world use cases.
- Studied the required features, including workload analysis, model pricing, cost optimization and savings recommendations.
- Identified the major technical components needed to build the application.
- Planned the initial development approach.
- Assumption: The brief arrived on 11 December, so I count 12 December as Day 1.

**Learned:**

- Understood how LLM API costs depend on input tokens, output tokens and request volume.
- Learned why model selection, prompt caching and batch pricing matter for cost optimization.
- Understood the difference between AI-powered workload extraction and deterministic cost calculations.

**Stuck on:**

- Understanding how to compare model quality and pricing across multiple providers accurately.

**Tomorrow:**

- Complete the initial frontend project setup.
- Organize the project structure and development environment.
- Begin implementing the core application foundation.

---

## Day 2 — 2026-12-13

**Hours worked:** 7.5 hours

**Shipped today:**

- Set up React, TypeScript, Vite and Tailwind CSS, and pushed the project to GitHub.
- Added the Day 1 build log and corrected it to the required format.
- Built the cost engine: monthly cost, model downgrade, routing, prompt caching, batch and the 20% committed discount.
- Added long-prompt pricing for Claude Haiku 5.5.
- Added a price list covering Anthropic, OpenAI, Google, Mistral, DeepSeek and Groq.
- Added tests for the cost engine and price list (9 passing).
- Set up GitHub Actions to run lint, type check and tests on every push.

**Learned:**

- Savings must be calculated step by step. Adding each discount separately counts the same money twice.
- A test that skips missing values can pass while the data is still wrong.
- Model prices and discount rules differ by provider and must be checked on official pages.

**Stuck on:**

- Some models had no batch discount, so their batch savings would have shown as zero. My first test did not catch it.
- Groq does not combine batch and caching discounts, but my calculation does. Not fixed yet.
- No customer conversation completed yet.

**Tomorrow:**

- Build the usage input form and keep its values after a page reload.
- Deploy the first live version.
- Message people who pay for LLM APIs and arrange conversations.

---

## Day 3 — 2026-12-14

**Hours worked:** 8.2 hours

**Shipped today:**

- Built the workload input form with support for multiple AI workloads.
- Added fields for current model, monthly requests, input and output tokens, task type, quality requirement, repeated prompt prefix and batch eligibility.
- Implemented localStorage persistence so workload information remains available after a page reload.
- Added the optimizer integration to connect workload inputs with the cost analysis engine.
- Built the Cost Overview dashboard showing current monthly cost, optimized monthly cost, estimated monthly savings and estimated yearly savings.
- Added per-workload optimization recommendations and a savings breakdown for model selection, smart routing, caching, batch processing and the assumed 20% Meterline discount.
- Initially removed the 20% discount while reviewing the calculation, then restored it after checking the assignment brief. The discount is disclosed as an assumption.
- Added five optimizer tests, bringing the total test count to 14.
- Ran ESLint, TypeScript checks, all 14 tests and the production build successfully.
- Cleaned up Vite starter CSS and removed unused starter files.
- Deployed the application to Vercel.

**Deployment:**

https://meterline-eosin.vercel.app/

**GitHub commits:**

- "feat: integrate workload optimizer and savings breakdown"
- "fix: remove starter styles"

**Learned:**

- Learned how to connect a workload form to an optimization engine.
- Understood how to persist form data using localStorage.
- Learned how to present optimization results through a dashboard and savings breakdown.
- Understood why the savings from different optimization levers must be calculated without double-counting.
- Learned how to deploy a React application using Vercel.

**Stuck on:**

- Model names and model-level pricing still need verification against official provider documentation.
- The frontier quality requirement needs further validation because the optimizer may recommend a model that does not satisfy the requested quality level.
- Groq caching and batch discount interaction still needs correction and testing.
- Backend storage, email capture, AI-powered workload extraction and shareable reports are not implemented yet.
- Customer conversations are still pending.

**Tomorrow:**

- Verify model names, prices, cached-input rates and batch discounts using official sources.
- Review and fix optimizer quality-tier recommendations.
- Test caching, batch processing and savings calculations with different workloads.
- Continue implementing the remaining assignment requirements, including backend storage, email capture and shareable reports.
- Start customer conversations and document feedback.

## Day 4 — 2026-12-15

**Hours worked:** 5.2hours

**Shipped today:**

- Reviewed the previous optimizer issue where selecting the frontier quality requirement could recommend GPT OSS 120B hosted by Groq.
- Changed Mistral Large 4, DeepSeek V4 Pro and GPT OSS 120B (Groq) from Tier 3 to Tier 2.
- Updated the model catalog tests so that all three quality tiers are required only for Anthropic, OpenAI and Google.
- Added a frontier classification test to ensure Tier 3 contains only the selected flagship models.
- Added an optimizer regression test to ensure frontier requirements recommend a Tier 3 model.
- Created "MODEL_TIERS.md" to document quality tier definitions, classification decisions and limitations.
- Successfully ran all 16 tests.
- Completed TypeScript type checking successfully.
- Completed ESLint validation successfully.

**Learned:**

- Learned why quality-tier classifications need clear criteria.
- Understood how regression tests prevent previously fixed bugs from returning.
- Learned that product quality classifications are judgments and should not be presented as official provider rankings.
- Understood the importance of documenting technical decisions and trade-offs.

**Stuck on:**

- Official model names and model-level pricing still need verification.
- Groq caching and batch discount interaction still needs correction.
- Results page improvements are pending.
- AI-powered workload extraction and backend integration are not implemented yet.
- Customer conversations are still pending.

**Tomorrow:**

- Improve the results dashboard with recommendation explanations and top-three model comparisons.
- Add a savings visualization and the required savings threshold messages.
- Continue implementing plain-English workload input.
- Work on backend storage, lead capture and shareable reports.
- Continue official pricing verification and customer conversations.