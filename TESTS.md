Meterline — Test Documentation



1\. Overview



Meterline uses Vitest for automated unit and API tests. The tests cover cost calculations, workload validation, model selection, report handling, API behavior, and input extraction.



Run the complete suite with:



npm test



2\. Test Environment



\- Test runner: Vitest

\- Language: TypeScript

\- Environment: Node.js

\- Test files: "tests/"

\- Execution mode: "vitest run"



3\. Test Coverage Areas



Test file| Area

"cost.test.ts"| Monthly cost calculations

"models.test.ts"| Model data and configuration

"optimizer.test.ts"| Model optimization

"analyze.test.ts"| Savings and optimization analysis

"summary.test.ts"| Report summary calculations

"form.test.ts"| Workload form validation

"reportInput.test.ts"| Report input validation

"report.test.ts"| Report data behavior

"report-api.test.ts"| Report API behavior

"sharePage.test.ts"| Public report page

"ids.test.ts"| Report ID handling

"limits.test.ts"| Usage limits and quotas

"extract.test.ts"| LLM extraction and parsing

"extract-api.test.ts"| Extraction API behavior

"llm.test.ts"| LLM request and response handling



4\. Cost Engine Test Areas



The cost engine should be tested for:



\- Input token cost.

\- Output token cost.

\- Monthly request volume.

\- Model price differences.

\- Model selection under quality constraints.

\- Caching savings.

\- Batch processing savings.

\- Prevention of double-counting savings.

\- Consistency between current and optimized costs.



5\. API and Security Test Areas



Tests cover relevant application behavior including:



\- Invalid workload input.

\- Malformed extraction responses.

\- Report validation.

\- Report identifier validation.

\- Usage quota enforcement.

\- Public report handling.



6\. Latest Verified Test Result



Previously executed on 17 December 2026:



Test files: 15 passed

Tests: 79 passed



These are the last verified results recorded during development. Run the suite again before final submission.



7\. Production Build



Run:



npm run build



The TypeScript and Vite production build completed successfully during the last recorded verification on 17 December 2026.



8\. Continuous Integration



GitHub Actions runs the project's automated checks through:



".github/workflows/ci.yml"



The workflow should be checked against the final package scripts before submission.



9\. Known Testing Limitations



Automated tests do not replace:



\- Real browser testing on mobile devices.

\- Production database integration checks.

\- Live Groq API behavior verification.

\- Lighthouse performance and accessibility audits.

\- End-to-end testing of the deployed application.



No Lighthouse scores or external load-test results are claimed without actual measurements.

