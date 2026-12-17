Project Retrospective — Meterline

1. What was the hardest bug you faced?

One challenging area was keeping the cost analysis and UI calculations consistent. The analysis logic and displayed savings needed to agree so that users would not see misleading optimization results.

The work involved reviewing the calculation flow and aligning the savings analysis with the UI. The exact root cause, debugging steps, and final lesson should be completed from the developer's actual debugging experience.

2. What decision did you reverse, and why?

During development, optimization assumptions needed to be reviewed carefully. A feature should not claim savings when its calculation is not implemented or verified.

The routing and committed-capacity assumptions require particular care. The final implementation and the reason for any reversed decision should be documented accurately based on the actual code changes.

3. How did your LLM prompt evolve?

The extraction prompt was designed to return structured JSON rather than free-form text.

The implementation uses:

- A maximum input length of 1,500 characters.
- A strict JSON schema.
- A defined list of task and quality categories.
- Explicit handling of missing or inferred values.
- Validation before extracted data is used.

A real failed input and the exact prompt change that fixed it still need to be added from an actual test.

4. How did you use AI coding tools?

AI assistance was used during development for implementation guidance, code review, debugging support, and documentation.

The developer should add one specific example of an AI-generated mistake that they personally identified and corrected. Do not claim an error was caught unless it actually happened.

5. How would you rate the project?

The project has a working React and TypeScript application, server-side API functionality, automated tests, and a production build.

The latest recorded verification on December 17, 2026, passed 79 tests across 15 test files, and the production build succeeded.

A final self-rating and explanation should be added by the developer after reviewing the completed requirements and known gaps.