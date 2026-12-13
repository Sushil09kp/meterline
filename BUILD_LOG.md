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