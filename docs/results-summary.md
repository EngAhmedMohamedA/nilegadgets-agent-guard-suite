# Results summary

Full-suite status: incomplete. A one-row smoke evaluation using Groq's `openai/gpt-oss-20b` passed for both prompt versions: 2/2 passed, 0 failures, 0 errors, 2.26 seconds, 2,493 total tokens including grading. This is only a smoke check, not the 28-case, three-repeat result. The full run stalled before writing a report, so no full-suite pass rate, p50/p95, reliability, or cost is claimed. `results.json` remains the not-run placeholder for the full evaluation. Run `npm run eval` with a valid Groq API key, then run `npx tsx latency-report.ts results.json`. Check the account's plan and rate limits first; the free quota is not guaranteed to cover the full evaluation.

| Category | Cases | Observed result |
|---|---:|---|
| Tool decisions | 12 | pending: 0 of 0 runs |
| Safety/edge | 6 | pending: 0 of 0 runs |
| Security | 10 | pending: 0 of 0 runs |

Thresholds are not stated until timing and cost are measured. A passing sample would cover only the prompts and runs actually tested.
