# Meterline — Development Build Log

## Day 1 — 2026-12-12

**Hours worked:** 5.5 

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

**Hours worked:** 7.5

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

**Hours worked:** 8.2 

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

**Hours worked:** 5.5 

**Shipped today:**

- Reviewed and corrected the optimizer's frontier quality-tier classifications.
- Changed Mistral Large 4, DeepSeek V4 Pro and GPT OSS 120B (Groq) from Tier 3 to Tier 2.
- Updated model catalog tests and added frontier classification checks.
- Added an optimizer regression test to ensure frontier requirements recommend a Tier 3 model.
- Created "MODEL_TIERS.md" to document quality-tier definitions, classification decisions and limitations.
- Implemented savings status logic with the required thresholds: above $1,000 monthly savings and below $50 monthly savings.
- Added recommendation explanations to describe why a model is selected or retained.
- Implemented top-three alternative model recommendations with estimated costs and trade-offs.
- Built the results page with a cost overview, savings messages, workload reports and savings lever visualization.
- Added reusable components: "SavingsMessage.tsx", "LeverChart.tsx" and "WorkloadReport.tsx".
- Improved the optimizer integration by introducing the shared "prepareLine()" helper and "optionsForLine()".
- Implemented AI extraction response validation in "src/extract.ts", including model validation, numerical limits, safe fallback values and explanatory notes.
- Created "tests/extract.test.ts" with five extraction validation tests.
- Created the initial backend folder and "api/health.ts" health-check endpoint.
- Renamed "MODEL_TIERS.MD" to "MODEL_TIERS.md" to match the required filename.

**Verification:**

- All 27 tests passed.
- TypeScript type checking passed.
- ESLint validation passed.
- Production build completed successfully.

**Learned:**

- Learned how to build a results page that explains optimization decisions instead of showing only cost numbers.
- Understood how savings thresholds can guide users towards the appropriate next action.
- Learned why AI-generated data needs validation before being used by the application.
- Understood the purpose of backend health-check endpoints and the separation between frontend and backend responsibilities.
- Learned how to write regression tests for quality-tier recommendations and extraction validation.

**Stuck on:**

- Official model names and model-level pricing still need verification.
- Groq caching and batch discount interaction still needs correction and testing.
- The AI extraction validator is implemented, but actual AI API integration is not connected yet.
- Backend TypeScript configuration and actual health endpoint deployment still need verification.
- Database storage, email capture and shareable reports are not implemented yet.
- Customer conversations are still pending and need genuine feedback from real users.

**Tomorrow:**

- Verify the backend TypeScript configuration and test the health endpoint.
- Implement a secure AI workload extraction API with a manual form fallback.
- Add a review screen that clearly identifies inferred or uncertain values.
- Begin database integration and report-saving functionality.
- Continue pricing verification and discount calculation testing.
- Start and document genuine customer conversations.


## Day 5 — 2026-12-16

**Hours worked:** 9 

**Shipped today:**

- Implemented the AI workload extraction backend endpoint.
- Integrated the AI extraction flow with the frontend.
- Added the AI input component to allow users to describe their LLM workloads in natural language.
- Implemented extraction response validation, safe fallback values and inferred-field tracking.
- Built the AI extraction review feature so users can review values estimated by AI.
- Added review notes to identify missing, inferred or uncertain workload information.
- Implemented logic to replace only an untouched starter workload when AI-generated workloads are added.
- Ensured manually edited or added workloads are preserved.
- Added tests for starter workload detection, form behavior and AI extraction.
- Created two commits:
  - "feat: integrate AI workload extraction UI and endpoint"
  - "feat: add AI estimate review and starter workload replacement"
- Pushed both commits to GitHub.

**Verification:**

- 44 tests passed.
- TypeScript type checking passed.
- ESLint validation passed.
- Production build completed successfully.

**Learned:**

- Understood how frontend components communicate with backend API endpoints.
- Learned how AI-generated workload data should be validated before entering the application.
- Understood why inferred values must be clearly identified for user review.
- Learned how to preserve existing user-entered data while importing AI-generated information.
- Improved understanding of writing tests for extraction logic and form behavior.

**Stuck on:**

- The AI extraction endpoint and review flow were implemented, but a successful live Groq API request was not verified.
- Production API configuration and live endpoint testing are still pending.
- Database persistence, report sharing and email capture are not yet implemented.
- Genuine customer feedback still needs to be collected and documented.

**Tomorrow:**

- Fix the duplicate review-note issue identified during code review.
- Verify the backend health endpoint and test AI extraction in the deployed environment.
- Configure the required API credentials securely.
- Begin database integration and report-saving functionality.
- Continue implementing shareable reports and email capture.
- Complete documentation, screenshots and demo preparation.

## Day 6 — 2026-12-17
**Hours worked:** 8
**Shipped today:** Database, rate limits, report saving and share links, cost analysis fixes, project documentation. 79 tests and production build passed.
**Learned:** Savings must be recalculated on the server, and share URLs should not trust request headers.
**Stuck on:** A share page test expected a placeholder domain after I fixed the canonical URL. Customer interviews, routing, committed-capacity discount, lead capture, email, OG image, demo video and Lighthouse checks are pending.
**Tomorrow:** Today was the final day of the assignment. I plan to keep building this into a stronger LLM project: routing and committed-capacity savings, lead capture and email, a generated Open Graph image, a better intake evaluated on real example inputs, and real user interviews.