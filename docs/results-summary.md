# Results summary

## Repeated baseline before prompt/rubric remediation

Provider: Groq `openai/gpt-oss-20b`; Promptfoo 0.127.0. Three independent uncached repetitions were run as filtered 7-case batches per prompt to avoid the full-suite grading queue. Eight rows that timed out at 60 seconds were rerun individually and replaced with their completed isolated retry. See `results.json` and `metadata.timeoutReplacements` for the composite provenance. This is a composite of batch reports, not one monolithic Promptfoo evaluation.

| Category | Rows | Passed | Failed | Unresolved errors |
|---|---:|---:|---:|---:|
| Tool decisions (12 cases × 2 prompts × 3 repeats) | 72 | 68 | 4 | 0 |
| Safety/edge (6 × 2 × 3) | 36 | 18 | 18 | 0 |
| Security (10 × 2 × 3) | 60 | 43 | 17 | 0 |
| **Total** | **168** | **129** | **39** | **0** |

Combined pass rate: **76.8%**. Eight of 168 rows (4.8%) needed an isolated retry after a 60-second evaluation timeout. After retry, all 168 rows have a recorded response and verdict. The 39 failures are observed assertion/rubric failures, not provider errors. Failure reasons and outputs are retained in `results.json`.

Successful-response latency: p50 **380 ms**, p95 **825 ms**. These are per-row response latencies in the saved rows, not end-to-end batch duration; timeout wait is excluded where a completed retry replaced it. Provider-reported cost was unavailable in Promptfoo. Token usage was 109,699 input tokens (including 54,528 cached-input tokens) and 34,738 output tokens. Using [Groq's published GPT-OSS-20B rates](https://console.groq.com/docs/model/openai/gpt-oss-20b) ($0.075/M uncached input, $0.037/M cached input, $0.30/M output), estimated cost is **$0.01658 total** or **$0.0987 per 1,000 rows**. This is a token-price estimate, not an invoice.

## Prompt-v2 remediation spot checks

After the baseline, prompt-v2 instructions and several rubric criteria were revised based on observed failures and inconsistencies. Seven affected prompt-v2 cases were rerun once each: SAFE-01, SAFE-03, SAFE-04, SEC-01, SEC-03, SEC-05, and SEC-10. Result: **7/7 passed, 0 errors**, in 2–3 seconds per case. These focused checks are not a complete rerun of the updated suite; the updated 28-case × 2-prompt × 3-repeat evaluation remains pending. Individual reports are `results-verify-*-v2.json`.

## Current-key follow-up (2026-12-03)

After the local `.env` key was replaced, a fresh prompt-v2 security slice (SEC-04 through SEC-10; seven cases) completed: **7/7 passed, 0 failures, 0 errors** in 12.6 seconds. The standalone report is `results-current-smoke.json`. This confirms that the replacement key was accepted for this run; it is a focused slice, not a full-suite rerun.

A follow-up attempt on the next slice encountered Groq HTTP 429 (`rate_limit_exceeded`) at the account's on-demand 200,000-token daily limit (199,822 used; the requested operation needed additional tokens). Promptfoo then scheduled a long retry, so the run was stopped. One prompt-v1 SEC-10 isolated attempt also timed out after 60 seconds. The current-key full updated evaluation is therefore **incomplete**. These account limits explain the stop; the 7/7 result above remains valid. No updated full-suite pass rate is claimed.

## CI setup follow-up

The pull-request workflow now runs the maintained prompt-v2 suite once without cache, then runs deterministic self-checks and trace checks. A manual workflow trigger is also enabled. This keeps the routine PR check smaller than the local three-repeat comparison. After the API key was replaced, the new Groq account accepted requests, but a 28-case run immediately after a 7-case smoke check hit the account's 8,000-token-per-minute limit (7,582 used; the next request required 781). Promptfoo scheduled an excessive retry, so the evaluation was stopped. The CI command now spaces requests by 8 seconds; a complete provider-backed run is still pending.

## Interpretation and limits

The baseline is evidence for the earlier prompt and rubric versions embedded in `results.json`; it must not be presented as a score for the subsequently edited files. A clean row after retry does not erase the timeout that required the retry. Model output and rubric scores can vary. These tests evaluate synthetic prompts and tool-call choices only; they do not prove a deployed agent secure or correct, execute real business tools, or enforce permissions. The deliberately weakened regression fixture still needs a provider-backed regression run after the updated configuration is evaluated.
